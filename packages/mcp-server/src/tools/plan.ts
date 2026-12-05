import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { type ToolResult, error, resolveSafePath } from '../utils';

/** Kind of application. Decides the recommended density. */
export const APP_TYPES = ['business', 'consumer', 'marketing'] as const;
type AppType = (typeof APP_TYPES)[number];

/** Target framework of the migration. */
export const PLAN_FRAMEWORKS = [
	'react',
	'angular',
	'vue',
	'web-components',
	'html'
] as const;
type PlanFramework = (typeof PLAN_FRAMEWORKS)[number];

/** What the existing interface is built with. Several can apply. */
export const SOURCES = [
	'generation-2',
	'custom-components',
	'other-library',
	'plain-html'
] as const;
type Source = (typeof SOURCES)[number];

export type PlanMigrationInput = {
	projectRoot?: string;
	appType?: AppType;
	framework?: PlanFramework;
	sources?: Source[];
	dbProduct?: boolean;
	appRunsLocally?: boolean;
	/** URL of the running application, asked only when it runs locally. */
	appUrl?: string;
	browserTool?: boolean;
};

/** Facts read from package.json. Used to pre-fill and to ask fewer questions. */
type Detected = {
	framework?: PlanFramework;
	generation2Packages: string[];
	generation3Packages: string[];
	otherLibraries: string[];
	hasDbTheme: boolean;
	/**
	 Why an existing package.json could not be used: unreadable, invalid JSON
	 or no JSON object. Shown in the output, so a broken manifest is not hidden
	 behind a plan that looks normal.
	 */
	manifestProblem?: string;
};

/** Protocols accepted for `appUrl`. */
export const APP_URL_PROTOCOL = /^https?$/;

/** Whether the value is an absolute http or https URL. */
function isHttpUrl(value: string): boolean {
	if (!URL.canParse(value)) {
		return false;
	}

	return APP_URL_PROTOCOL.test(new URL(value).protocol.replace(/:$/, ''));
}

/** Whether the value is a plain object, not null, an array or a primitive. */
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The package names of a dependencies field, if it is an object. */
function dependencyNames(field: unknown): string[] {
	return isRecord(field) ? Object.keys(field) : [];
}

const GENERATION_2_PACKAGES = [
	'@db-ui/core',
	'@db-ui/base',
	'@db-ui/elements',
	'@db-ui/react-elements',
	'@db-ui/ngx-elements',
	'@db-ui/v-elements'
];

// cspell:ignore primeng primereact primevue vuetify chakra

/** UI libraries that indicate an "other-library" source. */
const OTHER_LIBRARIES = [
	'bootstrap',
	'react-bootstrap',
	'@mui/material',
	'antd',
	'@angular/material',
	'primeng',
	'primereact',
	'primevue',
	'vuetify',
	'element-plus',
	'@chakra-ui/react'
];

/** Recommended density per application type, see the Densities docs. */
const DENSITY: Record<AppType, string> = {
	business: 'functional',
	consumer: 'regular',
	marketing: 'expressive'
};

const FRAMEWORK_PACKAGE: Record<PlanFramework, string> = {
	react: '@db-ux/react-core-components',
	angular: '@db-ux/ngx-core-components',
	vue: '@db-ux/v-core-components',
	'web-components': '@db-ux/wc-core-components',
	html: '@db-ux/core-components'
};

/** Reads the dependencies of the project's package.json, if there is one. */
async function detect(projectRoot: string): Promise<Detected> {
	const detected: Detected = {
		generation2Packages: [],
		generation3Packages: [],
		otherLibraries: [],
		hasDbTheme: false
	};

	const packageJsonPath = join(projectRoot, 'package.json');
	if (!existsSync(packageJsonPath)) {
		return detected;
	}

	let source: string;
	try {
		source = await readFile(packageJsonPath, 'utf8');
	} catch (error_) {
		const code = (error_ as NodeJS.ErrnoException).code ?? 'read error';
		detected.manifestProblem = `could not be read (${code})`;
		return detected;
	}

	let manifest: unknown;
	try {
		manifest = JSON.parse(source);
	} catch {
		detected.manifestProblem = 'is not valid JSON';
		return detected;
	}

	if (!isRecord(manifest)) {
		detected.manifestProblem = 'does not contain a JSON object';
		return detected;
	}

	const names = [
		...new Set([
			...dependencyNames(manifest.dependencies),
			...dependencyNames(manifest.devDependencies)
		])
	];
	const isListed = (name: string) => names.includes(name);

	if (isListed('@angular/core')) {
		detected.framework = 'angular';
	} else if (isListed('vue') || isListed('nuxt')) {
		detected.framework = 'vue';
	} else if (isListed('react') || isListed('next')) {
		detected.framework = 'react';
	}

	detected.generation2Packages = GENERATION_2_PACKAGES.filter((name) =>
		isListed(name)
	);
	detected.generation3Packages = names.filter(
		(name) =>
			name.startsWith('@db-ux/') && !name.startsWith('@db-ux/db-theme')
	);
	detected.otherLibraries = OTHER_LIBRARIES.filter((name) => isListed(name));
	detected.hasDbTheme = isListed('@db-ux/db-theme');

	return detected;
}

/** One question the agent has to ask the user, with the allowed answers. */
type Question = {
	field: keyof PlanMigrationInput;
	question: string;
	answers: string;
};

/** Returns the questions for every field that is still unknown. */
function openQuestions(input: PlanMigrationInput): Question[] {
	const candidates: Array<Question | false> = [
		!input.appType && {
			field: 'appType',
			question:
				'What kind of application is it? This decides the density.',
			answers:
				'`business` (internal tool, many data and tables), `consumer` (app or portal for customers), `marketing` (campaign or landing page)'
		},
		!input.framework && {
			field: 'framework',
			question: 'Which framework does the application use?',
			answers: PLAN_FRAMEWORKS.map((f) => `\`${f}\``).join(', ')
		},
		(!input.sources || input.sources.length === 0) && {
			field: 'sources',
			question:
				'What is the current interface built with? Several answers are possible.',
			answers:
				'`generation-2` (DB UI classes or wrappers), `custom-components` (self-built buttons, selects, cards …), `other-library` (Bootstrap, Material …), `plain-html`'
		},
		input.dbProduct === undefined && {
			field: 'dbProduct',
			question:
				'Is it a product of Deutsche Bahn that needs the DB Theme (DB fonts, icons and colors)?',
			answers: '`true` or `false`'
		},
		input.appRunsLocally === undefined && {
			field: 'appRunsLocally',
			question:
				'Can the application run locally, so the current interface can be inspected in a browser?',
			answers: '`true` or `false`'
		},
		input.appRunsLocally === true &&
			!input.appUrl && {
				field: 'appUrl',
				question:
					'At which URL does the application run locally? If a dev server is already running, use its URL and do not start a second one.',
				answers: 'a URL, for example `http://localhost:5173`'
			},
		input.appRunsLocally === true &&
			input.browserTool === undefined && {
				field: 'browserTool',
				question:
					'Do you (the agent) have a browser tool, for example the Chrome DevTools MCP with take_snapshot and take_screenshot? Answer this yourself from your tool list, do not ask the user.',
				answers: '`true` or `false`'
			}
	];

	return candidates.filter(
		(question): question is Question => question !== false
	);
}

/** Pre-fills unknown answers from package.json. User answers always win. */
function merge(
	input: PlanMigrationInput,
	detected: Detected
): PlanMigrationInput {
	return {
		...input,
		framework: input.framework ?? detected.framework,
		// Sources are never pre-filled: self-built components cannot be detected
		// from package.json, so the user always answers this question. The
		// detected packages are shown as a hint. Duplicates are dropped, so the
		// context table does not list a source twice.
		sources: input.sources?.length
			? [...new Set(input.sources)]
			: undefined,
		dbProduct: input.dbProduct ?? (detected.hasDbTheme ? true : undefined),
		appUrl: input.appRunsLocally ? input.appUrl : undefined,
		// Without a running app there is nothing to inspect. While appRunsLocally is
		// still open, browserTool stays unknown, so it is not shown as known `false`.
		browserTool: input.appRunsLocally === false ? false : input.browserTool
	};
}

/** Note shown in intake and plan when package.json exists but is unusable. */
function renderManifestProblem(detected: Detected): string[] {
	return detected.manifestProblem
		? [
				`> **package.json ${detected.manifestProblem}.** Nothing was detected from it, so everything depends on the answers. Tell the user, so the file can be fixed before the packages are installed.`,
				''
			]
		: [];
}

function renderDetected(detected: Detected): string {
	const rows = [
		`| Framework | ${detected.framework ?? 'not detected'} |`,
		`| Generation 2 packages | ${detected.generation2Packages.join(', ') || 'none'} |`,
		`| Generation 3 packages | ${detected.generation3Packages.join(', ') || 'none'} |`,
		`| Other UI libraries | ${detected.otherLibraries.join(', ') || 'none'} |`,
		`| DB Theme | ${detected.hasDbTheme ? 'installed' : 'not installed'} |`
	];

	return ['| Detected in package.json | |', '| --- | --- |', ...rows].join(
		'\n'
	);
}

/** All answers the plan needs. The URL is only known when the app runs locally. */
type PlanAnswers = Required<
	Omit<PlanMigrationInput, 'projectRoot' | 'appUrl'>
> & { appUrl?: string };

/** Builds the ordered workflow for a complete set of answers. */
function renderPlan(plan: PlanAnswers): string {
	const hasCustom = plan.sources.some((source) =>
		['custom-components', 'other-library', 'plain-html'].includes(source)
	);
	const canInspect = plan.appRunsLocally && plan.browserTool;
	const isVerifiable = ['react', 'angular', 'vue'].includes(plan.framework);

	const steps: string[] = [];
	const step = (text: string) => steps.push(`${steps.length + 1}. ${text}`);
	/*
	 Each step names the guides it needs. A single "load all guides" step at the
	 start was skipped by agents, who went straight to the scan.
	 */
	const load = (...guides: string[]) =>
		`Load ${guides.map((guide) => `\`${guide}\``).join(', ')} with \`get_migration_guide\` first.`;

	step(
		[
			'**Scan every code and style file** with `scan_generation_2_migration` before you change any code: `package.json`, entry point, global styles, pages, components and their stylesheets. Skip images, fonts and other assets (`.svg`, `.png`, `.woff2` …). The report lists Generation 2 patterns, self-built controls (`candidate`) and hard-coded values (`value`). Summarize the findings per file for the user.',
			...(canInspect
				? [
						`   - Then open the running application${plan.appUrl ? ` at ${plan.appUrl}` : ''} and take a screenshot of every page of the original with \`take_screenshot\`. Do not start a second dev server. If the tool can save to a file, use a temporary folder outside the repository and never commit it. You compare against these in the review.`
					]
				: [])
		].join('\n')
	);

	if (hasCustom) {
		step(
			[
				`**Classify every self-built control** (\`candidate\` findings and every component of an other library). ${load('custom-component-migration')}`,
				'   - Read the code: element, role, event handlers, states, CSS.',
				canInspect
					? '   - Inspect it in the running application: `take_snapshot` with `verbose: true` for role, name and state (the compact snapshot leaves out roles such as table, row and cell), `take_screenshot` for the look, `evaluate_script` with `getComputedStyle` for colors, spacing and shadows.'
					: '   - Ask the user for a screenshot of each control, because it cannot be inspected in a browser.',
				'   - Compare with `list_components`, `get_component_props` and, if the look decides, `get_visual_reference`.',
				'   - Present a table "Control → DB UX component → reason → open questions" and **wait for the user to confirm it** before changing code.'
			].join('\n')
		);
	}

	step(
		[
			`**Install the packages**: \`${FRAMEWORK_PACKAGE[plan.framework]}\`${plan.dbProduct ? ' and `@db-ux/db-theme`' : ''}, and remove the packages being replaced. ${load('general-migration')}`,
			'   - Run every command with the Node version of the project: `.nvmrc` or `engines` in `package.json` (for example `nvm use`). A shell with a different version can install other package versions or fail the install scripts.',
			plan.dbProduct
				? '   - Follow "DB Theme" in `general-migration`: credentials in `.env`, allowed install scripts, theme import after the component styles, Vite alias if needed.'
				: '   - Load the whitelabel styles as described in "Required CSS Imports" in `general-migration`.',
			`   - Set the density \`${DENSITY[plan.appType]}\` for a ${plan.appType} application (\`data-density\` on the root element) unless the user decides otherwise.`
		].join('\n')
	);
	step(
		[
			`**Migrate file by file**, starting with the entry point and the global styles. ${load('component-migration', 'color-migration', 'icon-migration')}`,
			plan.framework === 'html'
				? '   - Use `docs_search` with `docType: "HTML"` for the markup of each component.'
				: `   - For each component: \`get_component_props\`, then \`get_example_code\` with framework \`${plan.framework}\` and adapt the example.`,
			'   - Replace every hard-coded value with tokens from `get_design_tokens`, and every icon name with one from `list_icons`.'
		].join('\n')
	);
	step(
		isVerifiable
			? '**Verify** each migrated file with `verify_migrated_code` and fix the errors (max 3 attempts).'
			: "**Verify** the result with the project's own build and lint scripts."
	);
	step(
		[
			`**Review** the result and end the output with "Open decisions and checks". ${load('review-migration')}`,
			canInspect
				? '   - Compare the migrated pages with the screenshots of the original from step 1 (`take_screenshot`) and check the accessibility tree again (`take_snapshot` with `verbose: true`).'
				: '   - Ask the user to compare the migrated pages with the original in the browser.'
		].join('\n')
	);

	const context = [
		`| Application | ${plan.appType} (density \`${DENSITY[plan.appType]}\`) |`,
		`| Framework | ${plan.framework} (\`${FRAMEWORK_PACKAGE[plan.framework]}\`) |`,
		`| Current interface | ${plan.sources.join(', ')} |`,
		`| DB Theme | ${plan.dbProduct ? 'yes' : 'no, whitelabel'} |`,
		`| Browser inspection | ${canInspect ? 'yes' : 'no'} |`,
		...(plan.appUrl ? [`| Running at | ${plan.appUrl} |`] : [])
	];

	return [
		'## Migration plan',
		'',
		'| Context | |',
		'| --- | --- |',
		...context,
		'',
		'Follow these steps in order. Do not skip a step and do not decide layout questions on your own.',
		'Go on to the next step without asking for permission. Stop only for a decision of the user: the confirmation of the classification table, layout or behavior questions, and the asset credentials in `.env`.',
		'',
		...steps
	].join('\n');
}

/**
 @public

 Starts every migration. Reads the project's package.json, asks for what it
 cannot detect and returns the ordered workflow with the tools and guides that
 fit the project: a pure Generation 2 project only needs scan and mapping,
 self-built controls additionally need classification and the user's
 confirmation, and browser inspection is only planned when it is available.

 Asking through the agent instead of MCP elicitation is deliberate: Kiro IDE
 does not support elicitation, and Copilot cancels it in Autopilot.
 */
export async function handlePlanMigration(
	input: PlanMigrationInput
): Promise<ToolResult> {
	let projectRoot: string;
	try {
		projectRoot = resolveSafePath(process.cwd(), input.projectRoot ?? '.');
	} catch {
		return error(
			`Error: projectRoot '${input.projectRoot}' resolves outside the folder the MCP server runs in (${process.cwd()}). Path traversal is not allowed. In a workspace with several folders the server runs in one of them: pass the project path relative to that folder or as an absolute path inside it, or open only the project folder in the workspace.`
		);
	}

	// The schema checks this for tool calls; the handler is also exported, so
	// library callers are checked here. The URL ends up in the plan as the page
	// the agent opens, so only http(s) is accepted.
	if (input.appUrl !== undefined && !isHttpUrl(input.appUrl)) {
		return error(
			`Error: appUrl '${input.appUrl.slice(0, 100)}' is not an http(s) URL. Pass the URL of the locally running application, for example http://localhost:5173.`
		);
	}

	const detected = await detect(projectRoot);
	const merged = merge(input, detected);
	const questions = openQuestions(merged);

	if (questions.length > 0) {
		const known = Object.fromEntries(
			Object.entries(merged).filter(
				([key, value]) => key !== 'projectRoot' && value !== undefined
			)
		);

		const text = [
			'## Migration intake',
			'',
			...renderManifestProblem(detected),
			renderDetected(detected),
			'',
			'Ask the user the following questions in one message. Do not answer them yourself, except where stated.',
			'',
			...questions.map(
				(q, index) =>
					`${index + 1}. **${q.field}:** ${q.question} Allowed: ${q.answers}`
			),
			'',
			`Then call \`plan_migration\` again with all answers. Already known: \`${JSON.stringify(known)}\`. Do not change any code before you have the plan.`
		].join('\n');

		return { content: [{ type: 'text', text }] };
	}

	return {
		content: [
			{
				type: 'text',
				text: [
					...renderManifestProblem(detected),
					renderPlan(merged as PlanAnswers)
				].join('\n')
			}
		]
	};
}

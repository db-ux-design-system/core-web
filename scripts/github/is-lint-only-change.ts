/**
Prints `true` if the head commit differs from the base ref only in ways that
the `lint` job fully validates, so builds and tests can be skipped.
Prints `false` otherwise. The reasoning is written to stderr.

Only git objects are compared (`git diff <base> <head>`, `git show <head>:<file>`),
never the working tree, so steps that ran before this script and changed
files in the checkout can't influence the result.

A change is lint-only if ONE of the following rules matches:

1. Lint-covered files only: every changed file matches LINT_COVERED_PATTERNS
   (docs, agent/editor config, lint config, non-pipeline GitHub metadata).
   Markdown under `packages/` is NOT included, Storybook renders those files.
   `docs/migration/` is NOT included either, it is shipped with the MCP server.

2. Lint tool bump (by Dependabot or a maintainer, the author doesn't matter):
   the only changed files are the ROOT `package.json` and `pnpm-lock.yaml`,
   in the root `package.json` only `devDependencies` entries changed, and
   every changed dependency is in LINT_ONLY_DEPENDENCIES.
   Manifests of workspace packages never qualify: their dependencies and
   peerDependencies are shipped to consumers or used by their tests.
   The lockfile must only change
   - the direct dependencies of the root importer, and only lint-only ones,
   - `packages` and `snapshots` entries that are new, removed, or lint-only.
     An entry which exists before and after with different content (a shared
     dependency which was re-resolved) is a change to build input, so it
     doesn't qualify,
   - nothing outside of `importers`, `packages` and `snapshots`.
   A lockfile-only change is never lint-only, it could bump any dependency.
   If the new tool version also requires code changes (reformatting, autofixes),
   the diff contains source files and rule 2 does not match, so the full
   pipeline runs.

Anything unexpected (including any error) results in `false`, so the full
pipeline runs (fail safe).

Usage: node scripts/github/is-lint-only-change.ts [baseRef] [headRef]
*/
import { execFileSync } from 'node:child_process';
import process from 'node:process';

/**
Files which no build, test or generated Storybook page consumes. If a PR only
touches these, the `lint` job is the only check which can be affected.
Patterns can be combined freely within one PR.

Deliberately NOT included: `.github/workflows/**` and `.github/actions/**`
(a pipeline change should run the pipeline), `.gitattributes`, `.browserslistrc`,
`.nvmrc`, `.prettierrc.json` (also read by generate-foundations.ts),
`docs/migration/**` (copied into the MCP server and covered by its tests),
and any markdown under `packages/` (rendered by Storybook).
*/
const LINT_COVERED_PATTERNS = [
	// Documentation
	/^[^\/]+\.md$/v, // README.md, AGENTS.md, ...
	/^docs\/(?!migration\/).+\.md$/v,
	/^\.changeset\/.+\.md$/v,
	/^\.github\/.+\.md$/v, // PR template, copilot instructions, ...
	/^LICENSE$/v,
	// Agent and editor config
	/^\.(?:kiro|claude|amazonq|vscode|idea)\//v,
	/^\.editorconfig$/v,
	// Lint and QA config
	/^\.config\//v,
	/^\.husky\//v,
	/^\.(?:markdownlint|prettier|stylelint)ignore$/v,
	/^\.yamllint\.yml$/v,
	// GitHub metadata which is not part of the pipeline
	/^\.github\/(?:CODEOWNERS|labeler\.yml|dependabot\.yml|renovate\.json)$/v,
	/^\.github\/ISSUE_TEMPLATE\//v,
	// Repository housekeeping
	/^\.gitignore$/v
];

/**
Tools that are only used for linting/QA of the repository itself. Only
relevant for the root `package.json`. `prettier` is deliberately missing:
the Storybook snippet generation calls `prettier.format`, so a bump can
change build output. `eslint` and `stylelint` are missing as well: they are
peers of `packages/eslint-plugin` and `packages/stylelint`, whose tests run
against the installed version, and `eslint` is also declared in the
Storybook manifests. Past bumps (#8840, #8874, #8924) always touched
workspace manifests too, so listing them would only suggest coverage which
doesn't exist.
*/
const LINT_ONLY_DEPENDENCIES = new Set([
	'knip',
	'cspell',
	'jscpd',
	'markdownlint-cli',
	'lint-staged',
	'husky',
	'@commitlint/cli',
	'validate-branch-name',
	'npm-package-json-lint',
	'xo',
	'@double-great/stylelint-a11y'
]);
const LINT_ONLY_PATTERNS = [
	/^@cspell\//v,
	/^eslint-(?:config|plugin)-/v,
	/^@typescript-eslint\//v,
	/^stylelint-/v
];

const ROOT_MANIFEST = 'package.json';
const LOCKFILE = 'pnpm-lock.yaml';
const ALLOWED_SECTION = 'devDependencies';
const ROOT_IMPORTER = '.';
/**
Top level lockfile blocks whose changes are the consequence of a manifest change.
*/
const LOCKFILE_GENERATED_BLOCKS = new Set([
	'importers',
	'packages',
	'snapshots'
]);
/**
Lockfile blocks where every entry is a package (`name@version`) at indent 2.
*/
const LOCKFILE_PACKAGE_BLOCKS = ['packages', 'snapshots'];

const baseReference = process.argv[2] ?? 'origin/main';
const headReference = process.argv[3] ?? 'HEAD';

/**
The default `maxBuffer` of 1 MiB is smaller than the repository's
`pnpm-lock.yaml`, `git show` of the lockfile would fail with ENOBUFS.
*/
const MAX_BUFFER = 64 * 1024 * 1024;

const git = (...gitArguments: string[]): string =>
	execFileSync('git', gitArguments, {
		encoding: 'utf8',
		maxBuffer: MAX_BUFFER
	});

/**
Reads a file from the head commit, never from the working tree.
*/
const readHead = (file: string): string =>
	git('show', `${headReference}:${file}`);

const isLintOnlyDependency = (name: string): boolean =>
	LINT_ONLY_DEPENDENCIES.has(name) ||
	LINT_ONLY_PATTERNS.some((pattern) => pattern.test(name));

const isLintCovered = (file: string): boolean =>
	LINT_COVERED_PATTERNS.some((pattern) => pattern.test(file));

/**
Returns `undefined` if the change is lint-only, otherwise the reason why not.
*/
const checkLintCoveredFiles = (files: string[]): string | undefined => {
	const unexpectedFile = files.find((file) => !isLintCovered(file));
	return unexpectedFile === undefined
		? undefined
		: `"${unexpectedFile}" is not covered by lint alone`;
};

/**
A reference to a file inside a `@db-ux/<package>/` (e.g. an import in a code
block). `scripts/check-docs.js` validates those against the build output, which
only exists in the build jobs, so a Markdown file with such a reference
needs the full pipeline.
*/
const PACKAGE_FILE_REFERENCE = /@db-ux\/[^\/\s"'`]+\/[^\s"'`]/v;

/**
Returns `undefined` if no changed Markdown file contains a package file
reference, otherwise the reason why not. Deleted files have no content to check.
Dot files and files inside dot folders (`.github/`, `.changeset/`, `.kiro/`, ...)
are skipped, `check-docs.js` doesn't check them either (`glob` with `dot: false`).
*/
const checkDocumentationReferences = (): string | undefined => {
	const existingFiles = git(
		'diff',
		'--name-only',
		'--no-renames',
		'--diff-filter=d',
		'--end-of-options',
		baseReference,
		headReference,
		'--'
	)
		.split('\n')
		.map((file) => file.trim())
		.filter(
			(file) =>
				file.endsWith('.md') &&
				file.split('/').every((segment) => !segment.startsWith('.'))
		);

	const referencingFile = existingFiles.find((file) =>
		PACKAGE_FILE_REFERENCE.test(readHead(file))
	);
	return referencingFile === undefined
		? undefined
		: `"${referencingFile}" references a @db-ux package file, check-docs needs the build output`;
};

/**
Splits a lockfile into its top level blocks (key without colon -> lines).
*/
const splitTopLevelBlocks = (lockfile: string): Map<string, string[]> => {
	const blocks = new Map<string, string[]>();
	let current = '';
	blocks.set(current, []);
	for (const line of lockfile.split(/\r?\n/v)) {
		const match = /^(?<key>[a-z][^\s:]*):/iv.exec(line);
		if (match?.groups?.key !== undefined) {
			current = match.groups.key;
			blocks.set(current, []);
		}

		blocks.get(current)?.push(line);
	}

	return blocks;
};

/**
Flattens the `importers` block to `importer|section|name -> specifier|version`
(lockfile v9 layout: importer at indent 2, section at 4, name at 6, fields at 8).
*/
const parseImporters = (lines: string[]): Map<string, string> => {
	const result = new Map<string, string>();
	let importer = '';
	let section = '';
	let name = '';
	for (const line of lines.slice(1)) {
		const indent = /^ */v.exec(line)?.[0].length ?? 0;
		const text = line.trim();
		if (text === '') {
			continue;
		}

		switch (indent) {
			case 2: {
				importer = text.replace(/:$/v, '');
				break;
			}

			case 4: {
				section = text.replace(/:$/v, '');
				break;
			}

			case 6: {
				name = text.replace(/:$/v, '').replaceAll(/^'|'$/gv, '');
				if (!result.has(`${importer}|${section}|${name}`)) {
					result.set(`${importer}|${section}|${name}`, '');
				}

				break;
			}

			default: {
				// Fields of a dependency (specifier, version) at indent 8 and deeper
				if (indent >= 8) {
					const key = `${importer}|${section}|${name}`;
					result.set(key, `${result.get(key) ?? ''}${text};`);
				}
			}
		}
	}

	return result;
};

/**
Flattens a `packages` or `snapshots` block to `entry key -> content`
(entries start at indent 2, e.g. `'@scope/name@1.0.0(peer@2.0.0)':`).
*/
const parsePackageEntries = (lines: string[]): Map<string, string> => {
	const result = new Map<string, string>();
	let key = '';
	for (const line of lines.slice(1)) {
		if (line.trim() === '') {
			continue;
		}

		const indent = /^ */v.exec(line)?.[0].length ?? 0;
		if (indent === 2) {
			key = line.trim().replace(/:$/v, '').replaceAll(/^'|'$/gv, '');
			result.set(key, '');
		} else {
			result.set(key, `${result.get(key) ?? ''}${line.trim()};`);
		}
	}

	return result;
};

/**
Extracts the package name of an entry key: `@scope/name@1.0.0(peer@2.0.0)` -> `@scope/name`.
*/
const packageNameOfEntry = (entryKey: string): string =>
	/^(?<name>@?[^@]+)@/v.exec(entryKey)?.groups?.name ?? entryKey;

/**
Returns `undefined` if the lockfile change is confined to lint dependencies.
*/
const checkLockfile = (): string | undefined => {
	const before = splitTopLevelBlocks(
		git('show', `${baseReference}:${LOCKFILE}`)
	);
	const after = splitTopLevelBlocks(readHead(LOCKFILE));

	for (const block of new Set([...before.keys(), ...after.keys()])) {
		if (
			!LOCKFILE_GENERATED_BLOCKS.has(block) &&
			JSON.stringify(before.get(block)) !==
				JSON.stringify(after.get(block))
		) {
			return `"${block === '' ? 'header' : block}" changed in ${LOCKFILE}`;
		}
	}

	// Direct dependencies: only lint-only ones of the root importer may change.
	const oldImporters = parseImporters(before.get('importers') ?? []);
	const newImporters = parseImporters(after.get('importers') ?? []);
	for (const key of new Set([
		...oldImporters.keys(),
		...newImporters.keys()
	])) {
		const [importer, , name] = key.split('|', 3);
		if (oldImporters.get(key) === newImporters.get(key)) {
			continue;
		}

		if (importer !== ROOT_IMPORTER) {
			return `"${name}" changed in importer "${importer}" of ${LOCKFILE}`;
		}

		if (!isLintOnlyDependency(name)) {
			return `"${name}" changed in ${LOCKFILE}`;
		}
	}

	// Transitive dependencies: an entry which exists before and after must not
	// change, unless it belongs to a lint-only package. New and removed entries
	// are the generated consequence of the bump.
	for (const block of LOCKFILE_PACKAGE_BLOCKS) {
		const oldEntries = parsePackageEntries(before.get(block) ?? []);
		const newEntries = parsePackageEntries(after.get(block) ?? []);
		for (const [key, content] of oldEntries) {
			if (
				newEntries.has(key) &&
				newEntries.get(key) !== content &&
				!isLintOnlyDependency(packageNameOfEntry(key))
			) {
				return `"${key}" was re-resolved in ${block} of ${LOCKFILE}`;
			}
		}
	}

	return undefined;
};

/**
Returns `undefined` if the change is a lint tool bump, otherwise the reason why not.
*/
const checkDependencyBump = (files: string[]): string | undefined => {
	type Dependencies = Record<string, string>;
	type Manifest = Record<string, unknown>;
	const unexpectedFile = files.find(
		(file) => file !== LOCKFILE && file !== ROOT_MANIFEST
	);
	if (unexpectedFile !== undefined) {
		return `"${unexpectedFile}" is neither the root ${ROOT_MANIFEST} nor ${LOCKFILE}`;
	}

	if (!files.includes(ROOT_MANIFEST)) {
		return `${ROOT_MANIFEST} did not change`;
	}

	const before = JSON.parse(
		git('show', `${baseReference}:${ROOT_MANIFEST}`)
	) as Manifest;
	// A deleted manifest throws here, which results in `false`.
	const after = JSON.parse(readHead(ROOT_MANIFEST)) as Manifest;

	// Any change outside of devDependencies (scripts, packageManager, pnpm...)
	const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
	for (const key of keys) {
		if (
			key !== ALLOWED_SECTION &&
			JSON.stringify(before[key]) !== JSON.stringify(after[key])
		) {
			return `"${key}" changed in ${ROOT_MANIFEST}`;
		}
	}

	const changedDependencies = new Set<string>();
	const oldDependencies = (before[ALLOWED_SECTION] ?? {}) as Dependencies;
	const newDependencies = (after[ALLOWED_SECTION] ?? {}) as Dependencies;
	for (const name of new Set([
		...Object.keys(oldDependencies),
		...Object.keys(newDependencies)
	])) {
		if (oldDependencies[name] !== newDependencies[name]) {
			changedDependencies.add(name);
		}
	}

	if (changedDependencies.size === 0) {
		return `no changed dependency found in ${ROOT_MANIFEST}`;
	}

	const unexpectedDependency = [...changedDependencies].find(
		(name) => !isLintOnlyDependency(name)
	);
	if (unexpectedDependency !== undefined) {
		return `"${unexpectedDependency}" is not a lint-only dependency`;
	}

	return files.includes(LOCKFILE) ? checkLockfile() : undefined;
};

const classify = (): { lintOnly: boolean; reason: string } => {
	const changedFiles = git(
		'diff',
		'--name-only',
		'--no-renames',
		'--end-of-options',
		baseReference,
		headReference,
		'--'
	)
		.split('\n')
		.map((file) => file.trim())
		.filter(Boolean);

	if (changedFiles.length === 0) {
		return { lintOnly: false, reason: 'no changed files found' };
	}

	const lintCoveredReason = checkLintCoveredFiles(changedFiles);
	if (lintCoveredReason === undefined) {
		const referenceReason = checkDocumentationReferences();
		return referenceReason === undefined
			? { lintOnly: true, reason: 'only lint-covered files changed' }
			: { lintOnly: false, reason: referenceReason };
	}

	const dependencyReason = checkDependencyBump(changedFiles);
	if (dependencyReason === undefined) {
		return { lintOnly: true, reason: 'lint tool bump' };
	}

	return {
		lintOnly: false,
		reason: `${lintCoveredReason}; ${dependencyReason}`
	};
};

try {
	const { lintOnly, reason } = classify();
	console.error(
		`${lintOnly ? 'Lint-only change' : 'Not lint-only'}: ${reason}`
	);
	console.log(lintOnly ? 'true' : 'false');
} catch (error) {
	console.error(
		`Not lint-only: classification failed (${error instanceof Error ? error.message : String(error)})`
	);
	console.log('false');
}

#!/usr/bin/env node
/**
 * Prints `true` if the current checkout differs from the base ref only in ways
 * that the `lint` job fully validates, so builds and tests can be skipped.
 * Prints `false` otherwise. The reasoning is written to stderr.
 *
 * A change is lint-only if ONE of the following rules matches:
 *
 * 1. Lint-covered files only: every changed file matches LINT_COVERED_PATTERNS
 *    (docs, agent/editor config, lint config, non-pipeline GitHub metadata).
 *    Markdown under `packages/` is NOT included, Storybook renders those files.
 *
 * 2. Lint tool bump (by Dependabot or a maintainer, the author doesn't matter):
 *    the only changed files are `package.json` files and `pnpm-lock.yaml`, in
 *    every changed `package.json` only dependency entries changed, and every
 *    changed dependency is in LINT_ONLY_DEPENDENCIES.
 *    A lockfile-only change is never lint-only, it could bump any transitive
 *    dependency. Transitive changes in the lockfile are not inspected, we accept
 *    that as they are the generated consequence of the manifest change.
 *    If the new tool version also requires code changes (reformatting, autofixes),
 *    the diff contains source files and rule 2 does not match, so the full
 *    pipeline runs.
 *
 * Anything unexpected results in `false`, so the full pipeline runs (fail safe).
 *
 * Usage: node scripts/github/is-lint-only-change.ts [baseRef]
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

/**
 * Files which no build, test or generated Storybook page consumes. If a PR only
 * touches these, the `lint` job is the only check which can be affected.
 * Patterns can be combined freely within one PR.
 *
 * Deliberately NOT included: `.github/workflows/**` and `.github/actions/**`
 * (a pipeline change should run the pipeline), `.gitattributes`, `.browserslistrc`,
 * `.nvmrc`, `.prettierrc.json` (also read by generate-foundations.ts), and any
 * markdown under `packages/` (rendered by Storybook).
 */
const LINT_COVERED_PATTERNS = [
	// Documentation
	/^[^/]+\.md$/, // README.md, AGENTS.md, ...
	/^docs\/.+\.md$/,
	/^\.changeset\/.+\.md$/,
	/^\.github\/.+\.md$/, // PR template, copilot instructions, ...
	/^LICENSE$/,
	// Agent and editor config
	/^\.(kiro|claude|amazonq|vscode|idea)\//,
	/^\.editorconfig$/,
	// Lint and QA config
	/^\.config\//,
	/^\.husky\//,
	/^\.(markdownlint|prettier|stylelint)ignore$/,
	/^\.yamllint\.yml$/,
	// GitHub metadata which is not part of the pipeline
	/^\.github\/(CODEOWNERS|labeler\.yml|dependabot\.yml|renovate\.json)$/,
	/^\.github\/ISSUE_TEMPLATE\//,
	// Repository housekeeping
	/^\.gitignore$/
];

/**
 * Tools that are only used for linting/QA.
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
	'prettier',
	'eslint',
	'stylelint',
	'@double-great/stylelint-a11y'
]);
const LINT_ONLY_PATTERNS = [
	/^@cspell\//,
	/^prettier-plugin-/,
	/^eslint-(config|plugin)-/,
	/^@typescript-eslint\//,
	/^stylelint-/
];

const LOCKFILE = 'pnpm-lock.yaml';
const DEPENDENCY_SECTIONS = new Set([
	'dependencies',
	'devDependencies',
	'peerDependencies',
	'optionalDependencies'
]);

type Manifest = Record<string, unknown>;
type Dependencies = Record<string, string>;

const baseRef = process.argv[2] ?? 'origin/main';

const git = (...gitArgs: string[]): string =>
	execFileSync('git', gitArgs, { encoding: 'utf8' });

const isLintOnlyDependency = (name: string): boolean =>
	LINT_ONLY_DEPENDENCIES.has(name) ||
	LINT_ONLY_PATTERNS.some((pattern) => pattern.test(name));

const isPackageJson = (file: string): boolean =>
	file === 'package.json' || file.endsWith('/package.json');

const isLintCovered = (file: string): boolean =>
	LINT_COVERED_PATTERNS.some((pattern) => pattern.test(file));

/** Returns `undefined` if the change is lint-only, otherwise the reason why not. */
const checkLintCoveredFiles = (files: string[]): string | undefined => {
	const unexpectedFile = files.find((file) => !isLintCovered(file));
	return unexpectedFile
		? `"${unexpectedFile}" is not covered by lint alone`
		: undefined;
};

/** Returns `undefined` if the change is a lint tool bump, otherwise the reason why not. */
const checkDependencyBump = (files: string[]): string | undefined => {
	const unexpectedFile = files.find(
		(file) => file !== LOCKFILE && !isPackageJson(file)
	);
	if (unexpectedFile) {
		return `"${unexpectedFile}" is neither a package.json nor ${LOCKFILE}`;
	}

	const changedDependencies = new Set<string>();

	for (const file of files.filter((candidate) => isPackageJson(candidate))) {
		let before: Manifest;
		try {
			before = JSON.parse(git('show', `${baseRef}:${file}`)) as Manifest;
		} catch {
			return `"${file}" does not exist on ${baseRef}`;
		}

		const after = JSON.parse(readFileSync(file, 'utf8')) as Manifest;

		// Any change outside the dependency sections (scripts, version, exports...)
		const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
		for (const key of keys) {
			if (
				!DEPENDENCY_SECTIONS.has(key) &&
				JSON.stringify(before[key]) !== JSON.stringify(after[key])
			) {
				return `"${key}" changed in ${file}`;
			}
		}

		for (const section of DEPENDENCY_SECTIONS) {
			const oldDeps = (before[section] ?? {}) as Dependencies;
			const newDeps = (after[section] ?? {}) as Dependencies;
			for (const name of new Set([
				...Object.keys(oldDeps),
				...Object.keys(newDeps)
			])) {
				if (oldDeps[name] !== newDeps[name]) {
					changedDependencies.add(name);
				}
			}
		}
	}

	if (changedDependencies.size === 0) {
		return 'no changed dependency found in any package.json';
	}

	const unexpectedDependency = [...changedDependencies].find(
		(name) => !isLintOnlyDependency(name)
	);
	if (unexpectedDependency) {
		return `"${unexpectedDependency}" is not a lint-only dependency`;
	}

	return undefined;
};

const changedFiles = git('diff', '--name-only', '--no-renames', baseRef)
	.split('\n')
	.map((file) => file.trim())
	.filter(Boolean);

if (changedFiles.length === 0) {
	console.error('Not lint-only: no changed files found');
	console.log('false');
	process.exit(0);
}

const lintCoveredReason = checkLintCoveredFiles(changedFiles);
if (!lintCoveredReason) {
	console.error('Lint-only change: only lint-covered files changed');
	console.log('true');
	process.exit(0);
}

const dependencyReason = checkDependencyBump(changedFiles);
if (!dependencyReason) {
	console.error('Lint-only change: lint tool bump');
	console.log('true');
	process.exit(0);
}

console.error(`Not lint-only: ${lintCoveredReason}; ${dependencyReason}`);
console.log('false');

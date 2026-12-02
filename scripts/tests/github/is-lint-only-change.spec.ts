import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';

const script = resolve(
	import.meta.dirname,
	'../../github/is-lint-only-change.ts'
);

const basePackageJson = {
	name: 'test',
	version: '1.0.0',
	scripts: { build: 'tsc' },
	devDependencies: { knip: '1.0.0', prettier: '3.0.0', vite: '5.0.0' }
};

let repo: string;

const git = (...args: string[]) =>
	execFileSync('git', args, { cwd: repo, stdio: 'pipe' });

const write = (file: string, content: string) => {
	const path = join(repo, file);
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, content);
};

const writePackageJson = (changes: Record<string, unknown> = {}) => {
	write(
		'package.json',
		JSON.stringify({ ...basePackageJson, ...changes }, null, 2)
	);
};

/** Stages the working tree like a PR checkout would contain it and runs the script against HEAD. */
const run = (): string => {
	git('add', '-A');
	return execFileSync('node', [script, 'HEAD'], {
		cwd: repo,
		stdio: ['pipe', 'pipe', 'pipe']
	})
		.toString()
		.trim();
};

describe('is-lint-only-change', () => {
	beforeEach(() => {
		repo = mkdtempSync(join(tmpdir(), 'lint-only-'));
		git('init', '--quiet');
		writePackageJson();
		write('README.md', '# Readme');
		write('src/index.ts', 'export const a = 1;');
		git('add', '-A');
		git(
			'-c',
			'user.name=test',
			'-c',
			'user.email=test@example.com',
			'commit',
			'--quiet',
			'-m',
			'init'
		);
	});

	afterEach(() => {
		rmSync(repo, { recursive: true, force: true });
	});

	describe('lint-covered files', () => {
		test('a new markdown file in docs is lint-only', () => {
			write('docs/new-guide.md', '# New guide');
			expect(run()).toBe('true');
		});

		test('a changed AGENTS.md is lint-only', () => {
			write('AGENTS.md', '# Agents');
			expect(run()).toBe('true');
		});

		test('a mix of docs, agent config and lint config is lint-only', () => {
			write('docs/new-guide.md', '# New guide');
			write('.kiro/steering/rule.md', '# Rule');
			write('.config/knip.jsonc', '{}');
			write('.github/CODEOWNERS', '* @owner');
			expect(run()).toBe('true');
		});

		test('a deleted markdown file is lint-only', () => {
			git('rm', '--quiet', 'README.md');
			expect(run()).toBe('true');
		});

		test('markdown under packages is NOT lint-only (rendered by Storybook)', () => {
			write('packages/components/docs/Migration.md', '# Migration');
			expect(run()).toBe('false');
		});

		test('a markdown file together with a source file is NOT lint-only', () => {
			write('docs/new-guide.md', '# New guide');
			write('src/index.ts', 'export const a = 2;');
			expect(run()).toBe('false');
		});

		test('a workflow change is NOT lint-only', () => {
			write('.github/workflows/default.yml', 'name: test');
			expect(run()).toBe('false');
		});

		test('no changes is NOT lint-only', () => {
			expect(run()).toBe('false');
		});
	});

	describe('dependency bumps', () => {
		test('a lint tool bump is lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write('pnpm-lock.yaml', 'lockfileVersion: 9');
			expect(run()).toBe('true');
		});

		test('a prettier bump is lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					prettier: '3.1.0'
				}
			});
			expect(run()).toBe('true');
		});

		test('a bump of a non lint-only dependency is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					vite: '6.0.0'
				}
			});
			expect(run()).toBe('false');
		});

		test('a lint tool bump together with a non lint-only bump is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					knip: '2.0.0',
					prettier: '3.0.0',
					vite: '6.0.0'
				}
			});
			expect(run()).toBe('false');
		});

		test('a changed script next to a lint tool bump is NOT lint-only', () => {
			writePackageJson({
				scripts: { build: 'tsc --noEmit' },
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			expect(run()).toBe('false');
		});

		test('a lockfile-only change is NOT lint-only', () => {
			write('pnpm-lock.yaml', 'lockfileVersion: 9');
			expect(run()).toBe('false');
		});

		test('a lint tool bump together with a source change is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write('src/index.ts', 'export const a = 2;');
			expect(run()).toBe('false');
		});
	});
});

import { execFileSync } from 'node:child_process';
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync
} from 'node:fs';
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

let repository: string;

const git = (...arguments_: string[]) =>
	execFileSync('git', arguments_, { cwd: repository, stdio: 'pipe' });

const write = (file: string, content: string) => {
	const path = join(repository, file);
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, content);
};

const writePackageJson = (changes: Record<string, unknown> = {}) => {
	write(
		'package.json',
		JSON.stringify({ ...basePackageJson, ...changes }, undefined, 2)
	);
};

const lockfile = ({
	knip = '1.0.0',
	vite = '5.0.0',
	esbuild = '0.20.0',
	utils: utilities = '8.0.0',
	extraSnapshot = '',
	settings = 'autoInstallPeers: true',
	padding = ''
} = {}) => `lockfileVersion: '9.0'

settings:
  ${settings}

importers:

  .:
    devDependencies:
      knip:
        specifier: ${knip}
        version: ${knip}
      vite:
        specifier: ${vite}
        version: ${vite}

  packages/a:
    dependencies:
      '@typescript-eslint/utils':
        specifier: ${utilities}
        version: ${utilities}
      lodash:
        specifier: 4.0.0
        version: 4.0.0

packages:

  knip@${knip}:
    resolution: {integrity: a}

  vite@${vite}:
    resolution: {integrity: b}

snapshots:

  knip@${knip}: {}

  vite@${vite}:
    dependencies:
      esbuild: ${esbuild}
${extraSnapshot}${padding}`;

/**
Unchanged snapshot entries which push the lockfile above 1 MiB, the default
`maxBuffer` of `execFileSync` (the real `pnpm-lock.yaml` is larger than that).
*/
const largeLockfilePadding = Array.from(
	{ length: 40_000 },
	(_, index) => `\n  unchanged-package-${index}@1.0.0: {}\n`
).join('');

const commit = (message: string) => {
	git('add', '-A');
	git(
		'-c',
		'user.name=test',
		'-c',
		'user.email=test@example.com',
		'commit',
		'--quiet',
		'--allow-empty',
		'-m',
		message
	);
};

let baseCommit: string;

/**
Commits the working tree like a PR would and runs the script on the two commits.
*/
const exec = (baseReference?: string, scriptPath = script): string =>
	execFileSync('node', [scriptPath, baseReference ?? baseCommit, 'HEAD'], {
		cwd: repository,
		stdio: ['pipe', 'pipe', 'pipe']
	})
		.toString()
		.trim();

const run = (baseReference?: string, scriptPath = script): string => {
	commit('change');
	return exec(baseReference, scriptPath);
};

describe('is-lint-only-change', () => {
	beforeEach(() => {
		repository = mkdtempSync(join(tmpdir(), 'lint-only-'));
		git('init', '--quiet');
		writePackageJson();
		write('pnpm-lock.yaml', lockfile());
		write('packages/a/package.json', JSON.stringify({ name: 'a' }));
		write('README.md', '# Readme');
		write('src/index.ts', 'export const a = 1;');
		commit('init');
		baseCommit = git('rev-parse', 'HEAD').toString().trim();
	});

	afterEach(() => {
		rmSync(repository, { recursive: true, force: true });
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

		test('markdown under docs/migration is NOT lint-only (shipped with the MCP server)', () => {
			write('docs/migration/db-ui/component-migration.md', '# Migration');
			expect(run()).toBe('false');
		});

		test('markdown referencing a @db-ux package file is NOT lint-only (check-docs needs the build)', () => {
			write(
				'docs/new-guide.md',
				"@import '@db-ux/core-components/nonexistent.css';"
			);
			commit('docs');
			expect(exec()).toBe('false');
		});

		test('markdown in a dot folder referencing a @db-ux package file is lint-only (check-docs skips dot folders)', () => {
			write(
				'.changeset/some-change.md',
				"@import '@db-ux/core-components/build/styles/rollup.css';"
			);
			write(
				'.github/copilot-instructions.md',
				"@import '@db-ux/core-foundations/build/styles/rollup.css';"
			);
			expect(run()).toBe('true');
		});

		test('markdown mentioning only a @db-ux package name is lint-only', () => {
			write('docs/new-guide.md', 'Install `@db-ux/core-components`.');
			expect(run()).toBe('true');
		});

		test('deleting a markdown file is lint-only', () => {
			write('docs/old.md', '# Old');
			commit('add old doc');
			baseCommit = git('rev-parse', 'HEAD').toString().trim();
			rmSync(join(repository, 'docs/old.md'));
			expect(run()).toBe('true');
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
			write('pnpm-lock.yaml', lockfile({ knip: '2.0.0' }));
			expect(run()).toBe('true');
		});

		test('a lint tool bump with a lockfile larger than 1 MiB is lint-only', () => {
			write(
				'pnpm-lock.yaml',
				lockfile({ padding: largeLockfilePadding })
			);
			commit('large lockfile');
			baseCommit = git('rev-parse', 'HEAD').toString().trim();
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write(
				'pnpm-lock.yaml',
				lockfile({ knip: '2.0.0', padding: largeLockfilePadding })
			);
			expect(run()).toBe('true');
		});

		test('a root eslint or stylelint bump is NOT lint-only (peers of workspace packages)', () => {
			for (const name of ['eslint', 'stylelint']) {
				writePackageJson({
					devDependencies: {
						...basePackageJson.devDependencies,
						[name]: '99.0.0'
					}
				});
				expect(run()).toBe('false');
			}
		});

		test('a lint tool bump without lockfile change is lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			expect(run()).toBe('true');
		});

		test('a prettier bump is NOT lint-only (used by the Storybook snippet generation)', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					prettier: '3.1.0'
				}
			});
			expect(run()).toBe('false');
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

		test('a changed packageManager next to a lint tool bump is NOT lint-only', () => {
			writePackageJson({
				packageManager: 'pnpm@11.0.0',
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			expect(run()).toBe('false');
		});

		test('a lint tool moved to dependencies is NOT lint-only', () => {
			writePackageJson({
				dependencies: { knip: '2.0.0' },
				devDependencies: { prettier: '3.0.0', vite: '5.0.0' }
			});
			expect(run()).toBe('false');
		});

		test('a lint tool bump in a workspace package is NOT lint-only', () => {
			write(
				'packages/a/package.json',
				JSON.stringify({
					name: 'a',
					dependencies: { '@typescript-eslint/utils': '9.0.0' }
				})
			);
			expect(run()).toBe('false');
		});

		test('a peerDependencies change of a workspace package is NOT lint-only', () => {
			write(
				'packages/a/package.json',
				JSON.stringify({
					name: 'a',
					peerDependencies: { stylelint: '>=19.0.0' }
				})
			);
			expect(run()).toBe('false');
		});

		test('a deleted workspace package.json is NOT lint-only', () => {
			git('rm', '--quiet', 'packages/a/package.json');
			expect(run()).toBe('false');
		});

		test('a deleted root package.json is NOT lint-only', () => {
			git('rm', '--quiet', 'package.json');
			expect(run()).toBe('false');
		});

		test('an invalid package.json is NOT lint-only and does not crash', () => {
			write('package.json', '{ invalid');
			expect(run()).toBe('false');
		});

		test('a missing base ref is NOT lint-only and does not crash', () => {
			write('docs/new-guide.md', '# New guide');
			expect(run('origin/does-not-exist')).toBe('false');
		});

		test('a lockfile-only change is NOT lint-only', () => {
			write('pnpm-lock.yaml', lockfile({ knip: '2.0.0' }));
			expect(run()).toBe('false');
		});

		test('a lint tool bump with a changed non lint-only dependency in the lockfile is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write('pnpm-lock.yaml', lockfile({ knip: '2.0.0', vite: '5.1.0' }));
			expect(run()).toBe('false');
		});

		test('a lint tool bump with changed lockfile settings is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write(
				'pnpm-lock.yaml',
				lockfile({ knip: '2.0.0', settings: 'autoInstallPeers: false' })
			);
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

		test('a lint tool bump with a deleted lockfile is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			git('rm', '--quiet', 'pnpm-lock.yaml');
			expect(run()).toBe('false');
		});

		test('a lint-named dependency changing in a workspace importer is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write(
				'pnpm-lock.yaml',
				lockfile({ knip: '2.0.0', utils: '9.0.0' })
			);
			expect(run()).toBe('false');
		});

		test('a shared transitive dependency which was re-resolved is NOT lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write(
				'pnpm-lock.yaml',
				lockfile({ knip: '2.0.0', esbuild: '0.21.0' })
			);
			expect(run()).toBe('false');
		});

		test('new transitive entries of a lint tool bump are lint-only', () => {
			writePackageJson({
				devDependencies: {
					...basePackageJson.devDependencies,
					knip: '2.0.0'
				}
			});
			write(
				'pnpm-lock.yaml',
				lockfile({
					knip: '2.0.0',
					extraSnapshot: '\n  new-helper@1.0.0: {}\n'
				})
			);
			expect(run()).toBe('true');
		});
	});

	describe('CI invocation', () => {
		test('the script runs from outside the repository with SHAs as refs', () => {
			const copy = join(tmpdir(), `lint-only-copy-${Date.now()}.ts`);
			writeFileSync(copy, readFileSync(script, 'utf8'));
			try {
				write('docs/new-guide.md', '# New guide');
				expect(run(baseCommit, copy)).toBe('true');
			} finally {
				rmSync(copy, { force: true });
			}
		});

		test('the working tree is not read, only the committed head', () => {
			write('src/index.ts', 'export const a = 2;');
			commit('source change');
			// A step before the classifier reverted the source and left a doc change.
			write('src/index.ts', 'export const a = 1;');
			write('docs/new-guide.md', '# New guide');
			expect(exec()).toBe('false');
		});
	});
});

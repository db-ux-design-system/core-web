// Self-Healing CI Orchestrator
//
// Runs lint, test, and check:format in parallel, attempts auto-fixes on failure,
// and exits with a code indicating the result for the GitHub Actions workflow.
//
// Exit codes:
//   0 - All checks passed
//   1 - Checks failed, fixes did not produce changes (unfixable)
//   2 - Checks failed, fixes produced file changes

import { spawn, type ChildProcess } from 'node:child_process';
import { appendFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';

// ─── Interfaces ──────────────────────────────────────────────────────────────

export type Command = {
	command: string;
	args: string[];
};

export type CheckConfig = {
	name: string;
	checkCommand: Command;
	fixCommands: Command[];
};

export type CheckResult = {
	name: string;
	passed: boolean;
	timedOut: boolean;
	duration: number;
	// Combined stdout/stderr of the check command, used for the failure report.
	output?: string;
	exitCode?: number;
};

export type OrchestratorResult = {
	exitCode: 0 | 1 | 2;
	checkResults: CheckResult[];
	fixesApplied: string[];
	filesChanged: boolean;
};

// ─── Constants ───────────────────────────────────────────────────────────────

export const exitAllPassed = 0;
export const exitUnfixable = 1;
export const exitFixedWithChanges = 2;

export const commandTimeoutMs = 120_000; // 120 seconds per command
export const totalTimeoutMs = 300_000; // 300 seconds total

export const checkFixMap: CheckConfig[] = [
	{
		name: 'lint:xo',
		checkCommand: { command: 'pnpm', args: ['run', 'lint:xo', '--quiet'] },
		fixCommands: [
			{ command: 'pnpm', args: ['run', 'lint:xo', '--fix', '--quiet'] }
		]
	},
	{
		name: 'lint:knip',
		checkCommand: { command: 'pnpm', args: ['run', 'lint:knip'] },
		fixCommands: [
			{ command: 'pnpm', args: ['run', 'lint:knip', '--fix'] },
			{ command: 'pnpm', args: ['install', '--no-frozen-lockfile'] }
		]
	},
	{
		name: 'lint:stylelint',
		checkCommand: {
			command: 'pnpm',
			args: ['run', 'lint:stylelint', '--quiet']
		},
		fixCommands: [
			{
				command: 'pnpm',
				args: ['run', 'lint:stylelint', '--fix', '--quiet']
			}
		]
	},
	{
		name: 'lint:markdownlint',
		checkCommand: {
			command: 'pnpm',
			args: ['run', 'lint:markdownlint', '--quiet']
		},
		fixCommands: [
			{
				command: 'pnpm',
				args: ['run', 'lint:markdownlint', '--fix', '--quiet']
			}
		]
	},
	{
		name: 'lint:codespell',
		checkCommand: { command: 'pnpm', args: ['run', 'lint:codespell'] }, // Cspell already has --quiet in the script
		fixCommands: []
	},
	{
		name: 'lint:jscpd',
		checkCommand: {
			command: 'pnpm',
			args: ['run', 'lint:jscpd', '--silent']
		},
		fixCommands: []
	},
	{
		name: 'lint:package-json',
		checkCommand: { command: 'pnpm', args: ['run', 'lint:package-json'] },
		fixCommands: []
	},
	{
		// Copy of the platform's /api/components.json that the Storybook
		// overview pages are built from. The check only warns when the
		// platform is not reachable.
		name: 'lint:platform-components',
		checkCommand: {
			command: 'pnpm',
			args: ['run', 'lint:platform-components']
		},
		fixCommands: [
			{
				command: 'node',
				args: [
					'storybooks/_shared/overview/update-platform-components.ts'
				]
			}
		]
	},
	{
		// Committed Foundations pages of the composition Storybook.
		name: 'lint:storybook-foundations',
		checkCommand: {
			command: 'pnpm',
			args: ['run', 'lint:storybook-foundations']
		},
		fixCommands: [
			{
				command: 'node',
				args: ['storybooks/_shared/foundations/generate-foundations.ts']
			}
		]
	},
	{
		name: 'test:scripts',
		checkCommand: {
			command: 'pnpm',
			args: [
				'--filter',
				'scripts',
				'run',
				'test:scripts',
				'--reporter=dot'
			]
		},
		fixCommands: []
	},
	{
		name: 'test:agent-cli',
		checkCommand: {
			command: 'pnpm',
			args: [
				'--filter',
				'@db-ux/agent-cli',
				'run',
				'test',
				'--reporter=dot'
			]
		},
		fixCommands: [
			{
				command: 'pnpm',
				args: ['--filter', '@db-ux/agent-cli', 'run', 'test:update']
			}
		]
	},
	{
		name: 'test:components',
		checkCommand: {
			command: 'pnpm',
			args: [
				'--filter',
				'@db-ux/core-components',
				'run',
				'test',
				'--reporter=dot'
			]
		},
		fixCommands: []
	},
	{
		name: 'test:eslint-plugin',
		checkCommand: {
			command: 'pnpm',
			args: [
				'--filter',
				'@db-ux/core-eslint-plugin',
				'run',
				'test',
				'--reporter=dot'
			]
		},
		fixCommands: [
			{
				command: 'pnpm',
				args: [
					'--filter',
					'@db-ux/core-eslint-plugin',
					'run',
					'test:update'
				]
			}
		]
	},
	{
		name: 'test:mcp-server',
		checkCommand: {
			command: 'pnpm',
			args: ['--filter', '@db-ux/mcp-server', 'run', 'test']
		},
		fixCommands: []
	},
	{
		name: 'test:postcss-plugin',
		checkCommand: {
			command: 'pnpm',
			args: [
				'--filter',
				'@db-ux/core-postcss-plugin',
				'run',
				'test',
				'--reporter=dot'
			]
		},
		fixCommands: [
			{
				command: 'pnpm',
				args: [
					'--filter',
					'@db-ux/core-postcss-plugin',
					'run',
					'test:update'
				]
			}
		]
	},
	{
		name: 'check:format',
		checkCommand: {
			command: 'prettier',
			args: ['--check', '.', '--log-level', 'warn']
		},
		fixCommands: []
	},
	{
		// Server-side gate for the GitHub Actions dependency lockfile. The local
		// pre-commit hook can be bypassed (--no-verify, the GitHub web editor,
		// automation), so a workflow can be merged without a lockfile entry and
		// run tag-based deps outside the pinned inventory. `--verify` writes
		// nothing and fails when the lockfile is stale; the fix regenerates it,
		// and the orchestrator's git-status check then auto-commits the result
		// for review in the PR. A fix that errors or produces no change (e.g. a
		// suspicious moved pin that needs --accept-moved) leaves the tree clean,
		// so the orchestrator reports it as unfixable (exit 1).
		name: 'check:actions-lockfile',
		checkCommand: { command: 'gh', args: ['actions-lock', '--verify'] },
		fixCommands: [{ command: 'gh', args: ['actions-lock'] }]
	},
	{
		name: 'check:snapshot-newlines',
		checkCommand: {
			command: 'node',
			args: [
				'scripts/strip-final-newline.js',
				'showcases/screen-reader/__snapshots__/**/*.txt'
			]
		},
		fixCommands: [
			{
				command: 'node',
				args: [
					'scripts/strip-final-newline.js',
					'--fix',
					'showcases/screen-reader/__snapshots__/**/*.txt'
				]
			}
		]
	}
];

// Fix command that always runs last, after all other fixers, to ensure
// prettier formats whatever was changed by lint/markdownlint/stylelint/xo.
export const finalFixCommand: Command = {
	command: 'prettier',
	args: ['.', '--write', '--log-level', 'warn']
};

// ─── Logging ─────────────────────────────────────────────────────────────────

function log(message: string): void {
	console.log(message);
}

function logError(message: string): void {
	console.error(message);
}

// ─── Command Execution ───────────────────────────────────────────────────────

export type SpawnCommandOptions = {
	timeoutMs: number;
	abortSignal?: AbortSignal;
	// Buffer stdout/stderr and return it instead of streaming it. Parallel
	// checks would otherwise interleave their output, so nobody could tell
	// which check printed which line.
	capture?: boolean;
};

export type CommandExecResult = {
	exitCode: number | undefined;
	timedOut: boolean;
	output?: string;
};

const maxCapturedOutputLength = 1_000_000;

// Spawns a command and returns a promise that resolves with the exit code.
// Kills the process if it exceeds the timeout or if the abort signal fires.
export async function spawnCommand(
	command: string,
	args: string[],
	options: SpawnCommandOptions
): Promise<CommandExecResult> {
	return new Promise((resolve) => {
		let child: ChildProcess;
		let hasTimedOut = false;
		let hasSettled = false;
		let output = '';

		try {
			child = spawn(command, args, {
				stdio: options.capture
					? ['inherit', 'pipe', 'pipe']
					: 'inherit',
				shell: true
			});
		} catch (error) {
			resolve({
				exitCode: 1,
				timedOut: false,
				output: `Failed to spawn: ${String(error)}`
			});
			return;
		}

		const collect = (data: Uint8Array) => {
			if (output.length < maxCapturedOutputLength) {
				output += new TextDecoder().decode(data);
			}
		};

		child.stdout?.on('data', collect);
		child.stderr?.on('data', collect);

		const timeout = setTimeout(() => {
			hasTimedOut = true;
			child.kill('SIGTERM');
			// Force kill after 5s if SIGTERM doesn't work
			setTimeout(() => {
				if (!hasSettled) {
					child.kill('SIGKILL');
				}
			}, 5000);
		}, options.timeoutMs);

		const onAbort = () => {
			if (!hasSettled) {
				hasTimedOut = true;
				child.kill('SIGTERM');
				setTimeout(() => {
					if (!hasSettled) {
						child.kill('SIGKILL');
					}
				}, 5000);
			}
		};

		if (options.abortSignal) {
			options.abortSignal.addEventListener('abort', onAbort, {
				once: true
			});
		}

		child.on('error', (error) => {
			hasSettled = true;
			clearTimeout(timeout);
			if (options.abortSignal) {
				options.abortSignal.removeEventListener('abort', onAbort);
			}

			resolve({
				exitCode: 1,
				timedOut: false,
				output: `${output}\n${String(error)}`
			});
		});

		child.on('close', (code) => {
			hasSettled = true;
			clearTimeout(timeout);
			if (options.abortSignal) {
				options.abortSignal.removeEventListener('abort', onAbort);
			}

			resolve({
				exitCode: code ?? undefined,
				timedOut: hasTimedOut,
				output
			});
		});
	});
}

// ─── Check Execution ─────────────────────────────────────────────────────────

// Runs a single check command and returns the result.
async function runCheck(
	config: CheckConfig,
	spawn_: typeof spawnCommand,
	cmdTimeout: number,
	abortSignal?: AbortSignal
): Promise<CheckResult> {
	const start = Date.now();
	log(`🔍 Running check: ${config.name}`);

	const result = await spawn_(
		config.checkCommand.command,
		config.checkCommand.args,
		{
			timeoutMs: cmdTimeout,
			abortSignal,
			capture: true
		}
	);

	const duration = Date.now() - start;
	const output = result.output ?? '';
	const isPassed = !result.timedOut && result.exitCode === 0;

	let headline = `✅ Check "${config.name}" passed (${Math.round(duration / 1000)}s)`;
	if (result.timedOut) {
		headline = `⏱️ Check "${config.name}" timed out after ${Math.round(duration / 1000)}s`;
	} else if (!isPassed) {
		headline = `❌ Check "${config.name}" failed with exit code ${result.exitCode} (${Math.round(duration / 1000)}s)`;
	}

	// Print the buffered output as one block so it is attributable to the
	// check. Passing checks are collapsed in GitHub Actions.
	printCheckOutput(headline, output, !isPassed);

	return {
		name: config.name,
		passed: isPassed,
		timedOut: result.timedOut,
		duration,
		output,
		exitCode: result.exitCode
	};
}

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';

const stripAnsi = stripVTControlCharacters;

function printCheckOutput(
	headline: string,
	output: string,
	shouldExpand: boolean
): void {
	const trimmed = output.trim();
	if (isGitHubActions) {
		log(`::group::${headline}`);
		if (trimmed) {
			log(trimmed);
		}

		log('::endgroup::');
		if (shouldExpand) {
			// Groups are collapsed by default, repeat the headline outside.
			log(headline);
		}

		return;
	}

	log(headline);
	if (trimmed && shouldExpand) {
		log(trimmed);
	}
}

// ─── Failure Report ──────────────────────────────────────────────────────────

const reportTailLines = 25;
const maxLineLength = 300;

// Returns the last meaningful lines of a check's output.
export function tailOutput(
	output: string,
	maxLines: number = reportTailLines
): string {
	const lines = stripAnsi(output)
		.split(/\r?\n/)
		.map((line) => line.trimEnd())
		.filter((line) => line.trim().length > 0)
		.map((line) =>
			line.length > maxLineLength
				? `${line.slice(0, maxLineLength)}…`
				: line
		);
	return lines.slice(-maxLines).join('\n');
}

function escapeAnnotation(text: string): string {
	return text
		.replaceAll('%', '%25')
		.replaceAll('\r', '%0D')
		.replaceAll('\n', '%0A');
}

function escapeAnnotationProperty(text: string): string {
	return escapeAnnotation(text).replaceAll(':', '%3A').replaceAll(',', '%2C');
}

// Matches `path/to/file.ext:line:col` (xo, stylelint, tsc, ...).
const fileLocationPattern =
	/^\s*((?:[a-z]:)?[^\s:()]+\.[a-z]{1,5}):(\d+)(?::(\d+))?/i;

// Extracts file/line locations so GitHub can annotate them in the diff.
export function extractLocations(
	output: string
): Array<{ file: string; line: number; column?: number }> {
	const seen = new Set<string>();
	const locations: Array<{ file: string; line: number; column?: number }> =
		[];
	for (const line of stripAnsi(output).split(/\r?\n/)) {
		const match = fileLocationPattern.exec(line);
		if (!match) {
			continue;
		}

		const file = match[1].replaceAll('\\', '/');
		const key = `${file}:${match[2]}:${match[3] ?? ''}`;
		if (seen.has(key)) {
			continue;
		}

		seen.add(key);
		locations.push({
			file,
			line: Number(match[2]),
			column: match[3] ? Number(match[3]) : undefined
		});
	}

	return locations;
}

const maxLocationAnnotations = 10;

// Prints which checks failed and why. In GitHub Actions this also emits
// `::error` annotations and writes the job summary.
export type FailureReportOptions = {
	// Emit `::error` annotations (GitHub Actions only).
	annotate?: boolean;
	// Markdown job summary file ($GITHUB_STEP_SUMMARY).
	summaryFile?: string;
	// Plain-text copy of the report, so a later workflow step can print it
	// again right where the job fails.
	reportFile?: string;
};

export function printFailureReport(
	results: CheckResult[],
	options: FailureReportOptions = {}
): void {
	const failed = results.filter((r) => !r.passed);
	if (failed.length === 0) {
		return;
	}

	const headline = `❌ ${failed.length} check(s) failed:`;
	const plain: string[] = [headline];
	log(`\n${headline}`);
	const summary: string[] = [
		`## ❌ ${failed.length} check(s) failed`,
		'',
		'| Check | Reason |',
		'| --- | --- |'
	];
	const details: string[] = [];

	for (const result of failed) {
		const reason = result.timedOut
			? 'timed out'
			: `exit code ${result.exitCode ?? 'unknown'}`;
		const tail = tailOutput(result.output ?? '');
		const title = `─── ${result.name} (${reason}) ───`;
		log(`\n${title}`);
		log(tail || '(no output)');
		plain.push('', title, tail || '(no output)');

		summary.push(`| \`${result.name}\` | ${reason} |`);
		details.push(
			`<details><summary><code>${result.name}</code> (${reason})</summary>\n\n\`\`\`text\n${tail || '(no output)'}\n\`\`\`\n\n</details>`
		);

		if (!options.annotate) {
			continue;
		}

		log(
			`::error title=${escapeAnnotationProperty(`Check failed: ${result.name}`)}::${escapeAnnotation(`${reason}\n${tail}`)}`
		);
		for (const location of extractLocations(result.output ?? '').slice(
			0,
			maxLocationAnnotations
		)) {
			const column = location.column ? `,col=${location.column}` : '';
			log(
				`::error file=${escapeAnnotationProperty(location.file)},line=${location.line}${column},title=${escapeAnnotationProperty(result.name)}::${escapeAnnotation(`See "${result.name}" output`)}`
			);
		}
	}

	// The summary and report files are a nicety, never fail the run because of them.
	if (options.summaryFile) {
		try {
			appendFileSync(
				options.summaryFile,
				`${summary.join('\n')}\n\n${details.join('\n\n')}\n`
			);
		} catch {}
	}

	if (options.reportFile) {
		try {
			writeFileSync(options.reportFile, `${plain.join('\n')}\n`);
		} catch {}
	}
}

// ─── Fix Execution ───────────────────────────────────────────────────────────

// Runs fix commands sequentially for a failed check.
// Returns the list of fix command descriptions that were applied.
/* eslint-disable no-await-in-loop -- Sequential execution is intentional to avoid file conflicts */
async function runFixes(
	config: CheckConfig,
	spawn_: typeof spawnCommand,
	cmdTimeout: number,
	abortSignal?: AbortSignal
): Promise<string[]> {
	const applied: string[] = [];

	for (const fix of config.fixCommands) {
		const fixDescription = `${fix.command} ${fix.args.join(' ')}`;
		log(`🔧 Running fix: ${fixDescription}`);

		const result = await spawn_(fix.command, fix.args, {
			timeoutMs: cmdTimeout,
			abortSignal
		});

		if (result.timedOut) {
			logError(`⏱️ Fix "${fixDescription}" timed out`);
			continue;
		}

		if (result.exitCode !== 0) {
			logError(
				`❌ Fix "${fixDescription}" failed with exit code ${result.exitCode}`
			);
			continue;
		}

		log(`✅ Fix "${fixDescription}" completed successfully`);
		applied.push(fixDescription);
	}

	return applied;
}
/* eslint-enable no-await-in-loop */

// ─── Git Status ──────────────────────────────────────────────────────────────

// Detects file changes via `git status --porcelain`.
// Returns true if there are uncommitted changes.
export async function hasFileChanges(): Promise<boolean> {
	return new Promise((resolve) => {
		let output = '';
		let child: ChildProcess;

		try {
			child = spawn('git', ['status', '--porcelain'], {
				stdio: ['ignore', 'pipe', 'pipe'],
				shell: true
			});
		} catch {
			logError('❌ Failed to spawn git status');
			resolve(false);
			return;
		}

		child.stdout?.on('data', (data: Uint8Array) => {
			output += new TextDecoder().decode(data);
		});

		child.on('error', () => {
			logError('❌ git status command failed');
			resolve(false);
		});

		child.on('close', (code) => {
			if (code !== 0) {
				logError(`❌ git status exited with code ${code}`);
				resolve(false);
				return;
			}

			const hasChanges = output.trim().length > 0;
			if (hasChanges) {
				log(`📝 Changed files detected:\n${output.trim()}`);
			} else {
				log('📝 No file changes detected');
			}

			resolve(hasChanges);
		});
	});
}

// ─── Summary Table ───────────────────────────────────────────────────────────

function printSummaryTable(results: CheckResult[]): void {
	const rows = results.map((r) => ({
		check: r.name,
		status: r.timedOut
			? '⏱️ timeout'
			: r.passed
				? '✅ passed'
				: '❌ failed',
		durationSeconds: Math.round(r.duration / 1000)
	}));
	console.table(rows);
}

// ─── Orchestrator ─────────────────────────────────────────────────────────────

// Main orchestration function. Exported for testability.
export async function orchestrate(
	checks: CheckConfig[] = checkFixMap,
	options?: {
		commandTimeoutMs?: number;
		totalTimeoutMs?: number;
		spawnFn?: typeof spawnCommand;
		detectChangesFn?: typeof hasFileChanges;
		failureReport?: FailureReportOptions;
	}
): Promise<OrchestratorResult> {
	const timeout = options?.totalTimeoutMs ?? totalTimeoutMs;
	const cmdTimeout = options?.commandTimeoutMs ?? commandTimeoutMs;
	const spawn_ = options?.spawnFn ?? spawnCommand;
	const abortController = new AbortController();

	// Set up total timeout
	const totalTimer = setTimeout(() => {
		log(
			`⏱️ Total orchestrator timeout (${timeout / 1000}s) reached. Aborting all commands.`
		);
		abortController.abort();
	}, timeout);

	try {
		// Phase 1: Run all checks in parallel
		log('🚀 Starting parallel checks...');
		const checkPromises = checks.map(async (config) =>
			runCheck(config, spawn_, cmdTimeout, abortController.signal)
		);
		const checkResults = await Promise.allSettled(checkPromises);

		// Collect results
		const results: CheckResult[] = checkResults.map((settled, index) => {
			if (settled.status === 'fulfilled') {
				return settled.value;
			}

			// If a promise rejected (shouldn't happen, but handle gracefully)
			return {
				name: checks[index].name,
				passed: false,
				timedOut: false,
				duration: 0
			};
		});

		// Check if all passed
		const failedChecks = checks.filter(
			(_, index) => !results[index].passed
		);

		if (failedChecks.length === 0) {
			log('✅ All checks passed!');
			printSummaryTable(results);
			return {
				exitCode: exitAllPassed,
				checkResults: results,
				fixesApplied: [],
				filesChanged: false
			};
		}

		// Phase 2: Run fixes sequentially for failed checks
		// then always run prettier last to format whatever was changed by other fixers
		log(`🔧 ${failedChecks.length} check(s) failed. Running fixes...`);
		const allFixesApplied: string[] = [];

		for (const config of failedChecks) {
			log(`🔧 Fixing: ${config.name}`);
			// eslint-disable-next-line no-await-in-loop
			const fixes = await runFixes(
				config,
				spawn_,
				cmdTimeout,
				abortController.signal
			);
			allFixesApplied.push(...fixes);
		}

		// Always run prettier last so it formats any files changed by other fixers
		log(
			`🔧 Running final formatter: ${finalFixCommand.command} ${finalFixCommand.args.join(' ')}`
		);
		const finalResult = await spawn_(
			finalFixCommand.command,
			finalFixCommand.args,
			{ timeoutMs: cmdTimeout, abortSignal: abortController.signal }
		);
		if (finalResult.exitCode === 0) {
			allFixesApplied.push(
				`${finalFixCommand.command} ${finalFixCommand.args.join(' ')}`
			);
		}

		// Phase 3: Detect file changes
		const detectChanges = options?.detectChangesFn ?? hasFileChanges;
		const hasFilesChanged = await detectChanges();

		if (!hasFilesChanged) {
			log('❌ Fixes did not produce file changes. Exiting with code 1.');
			printSummaryTable(results);
			printFailureReport(results, options?.failureReport);
			return {
				exitCode: exitUnfixable,
				checkResults: results,
				fixesApplied: allFixesApplied,
				filesChanged: false
			};
		}

		log('✅ Fixes applied. Exiting with code 2.');
		printSummaryTable(results);
		printFailureReport(results, options?.failureReport);
		return {
			exitCode: exitFixedWithChanges,
			checkResults: results,
			fixesApplied: allFixesApplied,
			filesChanged: true
		};
	} finally {
		clearTimeout(totalTimer);
	}
}

// ─── Main Entry Point ────────────────────────────────────────────────────────

const selfPath = fileURLToPath(import.meta.url);
const isDirectExecution = process.argv.some(
	(arg) => arg !== undefined && path.resolve(arg) === selfPath
);
if (isDirectExecution) {
	log('🏁 Self-Healing CI Orchestrator starting...');
	const result = await orchestrate(checkFixMap, {
		failureReport: {
			annotate: isGitHubActions,
			summaryFile: process.env.GITHUB_STEP_SUMMARY,
			reportFile: process.env.VALIDATION_REPORT_FILE
		}
	});
	log(`🏁 Orchestrator finished with exit code ${result.exitCode}`);
	// eslint-disable-next-line unicorn/no-process-exit
	process.exit(result.exitCode);
}

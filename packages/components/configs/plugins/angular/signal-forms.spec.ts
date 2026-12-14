import { describe, expect, it } from 'vitest';

const {
	injectInvalidMessageGuard
	// eslint-disable-next-line @typescript-eslint/no-require-imports
} = require('./signal-forms.cjs');

/**
 * Shape of the Mitosis Angular output: `_refreshInvalidMessage()` calls
 * `_applyInvalidMessage()` (call site, must stay untouched) before the method
 * itself is declared.
 */
const generatedComponent = `export class DBInput {
  _refreshInvalidMessage() {
    const scheduled = scheduleAfterRender(() => this._applyInvalidMessage());
  }
  _applyInvalidMessage() {
    if (this._ref()?.nativeElement) {
      this._invalidMessage.set(this.invalidMessage() || this._ref()?.nativeElement.validationMessage);
    }
  }
}`;

describe('injectInvalidMessageGuard (#8888)', () => {
	it('returns early from _applyInvalidMessage while Signal Forms errors are set', () => {
		const result = injectInvalidMessageGuard(generatedComponent, 'DBInput');

		expect(result).toContain(`_applyInvalidMessage() {
    // Signal Forms errors take priority over the native validationMessage
    const signalFormErrors = this.errors();
    if (Array.isArray(signalFormErrors) && signalFormErrors.length > 0) {
      return;
    }
    if (this._ref()?.nativeElement) {`);
	});

	it('injects the guard into the declaration only, not into the call site', () => {
		const result: string = injectInvalidMessageGuard(
			generatedComponent,
			'DBInput'
		);

		expect(result.match(/const signalFormErrors/g)).toHaveLength(1);
		expect(result).toContain(
			'scheduleAfterRender(() => this._applyInvalidMessage());'
		);
		// The guard sits in front of the native fallback, never after it
		expect(result.indexOf('const signalFormErrors')).toBeLessThan(
			result.indexOf('validationMessage);')
		);
	});

	it('fails the build when _applyInvalidMessage() is missing', () => {
		expect(() =>
			injectInvalidMessageGuard(
				'export class DBExample { handleValidation() {} }',
				'DBExample'
			)
		).toThrow(
			'Signal Forms: _applyInvalidMessage() not found in DBExample'
		);
	});
});

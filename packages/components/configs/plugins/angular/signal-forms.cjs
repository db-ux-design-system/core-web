/**
 * Angular Signal Forms Mitosis Plugin
 *
 * Injects all Signal Forms compatibility code into Angular CVA components:
 * - Duck-Typing fields (hidden, errors InputSignals)
 * - @HostBinding for hidden state reflection
 * - :host([hidden]) CSS rule
 * - Validation bridge in handleValidation()
 * - Pattern type widening for RegExp[] from FieldState
 * - Value alias + bidirectional sync for components using 'values' (e.g. DBCustomSelect)
 *
 * This plugin runs AFTER the standard Angular plugin so it can transform
 * the Mitosis-generated output, and after `control-value-accessor.cjs`, whose
 * members it builds on.
 *
 * The component list lives in `form-components.cjs`, shared with the
 * ControlValueAccessor plugin.
 */
const { FORM_COMPONENTS } = require('./form-components.cjs');

/**
 * Injects Signal Forms duck-typing fields and @HostBinding into a CVA component.
 */
function injectDuckTypingFields(code) {
	// Add HostBinding import if not present
	if (!code.includes('HostBinding')) {
		code = code.replace(
			'} from "@angular/core";',
			'HostBinding, } from "@angular/core";'
		);
	}

	// Add booleanAttribute import if not present (needed for hidden input transform)
	if (!code.includes('booleanAttribute')) {
		code = code.replace(
			'} from "@angular/core";',
			'booleanAttribute, } from "@angular/core";'
		);
	}

	// Add output import if not present (needed for the injected `touch` output).
	// Components without their own Mitosis outputs (e.g. the button-based
	// DBTabItem) don't import `output`, so ensure it is present here.
	const coreImport = code.match(
		/import\s*\{([^}]*)\}\s*from\s*"@angular\/core";/
	);
	if (coreImport && !/\boutput\b/.test(coreImport[1])) {
		code = code.replace(
			'} from "@angular/core";',
			'output, } from "@angular/core";'
		);
	}

	// Inject hidden/errors inputs + @HostBinding before ngAfterViewInit
	// Find the first ngAfterViewInit() occurrence (the actual method definition)
	code = code.replace(
		/(\n\s*ngAfterViewInit\(\))/,
		`
		/** Signal Forms optional fields (Duck-Typing compatibility) */
		hidden = input(false, { transform: booleanAttribute });
		errors = input<readonly {message?: string}[] | undefined>(undefined);

		/** Signal Forms touch output — emitted on blur to mark the control as touched */
		touch = output<void>();

		/**
		 * Reflect Signal Forms hidden state to the host element.
		 * This intentionally intercepts Angular's native [hidden] binding —
		 * consumers using [hidden]="condition" will hide the component via
		 * :host([hidden]) { display: none !important }.
		 */
		@HostBinding('hidden') get isHidden() { return this.hidden(); }
$1`
	);

	// Add :host([hidden]) CSS rule
	code = code.replace(
		'`:host { display: contents; }`',
		'`:host { display: contents; } :host([hidden]) { display: none !important; }`'
	);

	return code;
}

/**
 * Injects a reactive effect that re-runs handleValidation() whenever
 * the `errors()` or `validation()` signals change. Without this,
 * validation UI is never updated when field state (e.g. touched)
 * toggles the validation prop externally after the initial render.
 */
function injectValidationEffect(code) {
	const effectCode = `
      // Signal Forms: re-run validation when errors or validation prop changes externally
      effect(
        () => {
          this.errors();
          this.validation();
          this.handleValidation();
        },
        Number(VERSION.major) < 19
          ? ({ allowSignalWrites: true } as any)
          : undefined
      );`;

	// Inject after `if (typeof window !== "undefined") {` in the constructor.
	// This is a stable anchor present in all Mitosis-generated Angular components.
	const anchor = 'if (typeof window !== "undefined") {';
	const anchorIdx = code.indexOf(anchor);
	if (anchorIdx === -1) {
		throw new Error(
			'Signal Forms: Could not find constructor window check to inject validation effect.'
		);
	}
	const insertIdx = anchorIdx + anchor.length;
	code = code.slice(0, insertIdx) + effectCode + code.slice(insertIdx);

	return code;
}

/**
 * Injects the validation bridge into handleValidation().
 * This drives aria-invalid and validation UI from Signal Forms errors.
 */
function injectValidationBridge(code) {
	const hasValidity = code.includes('_validity');

	// Ensure 'signal' is imported
	if (
		!code.includes('signal,') &&
		!code.includes('signal }') &&
		!code.includes(', signal')
	) {
		code = code.replace(
			/(\w+),?\s*\} from "@angular\/core";/,
			'$1, signal, } from "@angular/core";'
		);
	}

	// Declare _validMessage and _valid signals after errors input
	code = code.replace(
		'errors = input<readonly {message?: string}[] | undefined>(undefined);',
		`errors = input<readonly {message?: string}[] | undefined>(undefined);

		/** @internal Signal Forms validation state */
		_validMessage = signal<string | undefined>('');
		/** @internal Signal Forms validation state */
		_valid = signal<string | undefined>(undefined);`
	);

	// Connect _valid to aria-invalid in the template
	const ariaInvalidFrom = `[attr.aria-invalid]="validation() === 'invalid'"`;
	const ariaInvalidTernaryFrom = `[attr.aria-invalid]="validation() === 'invalid' ? 'true' : undefined"`;
	const hasAriaInvalid = code.includes(ariaInvalidFrom);
	const hasAriaInvalidTernary = code.includes(ariaInvalidTernaryFrom);

	code = code.replace(
		ariaInvalidFrom,
		`[attr.aria-invalid]="validation() !== 'no-validation' && (_valid() ?? validation()) === 'invalid'"`
	);
	// Switch uses a different aria-invalid pattern (ternary with 'true'/undefined)
	code = code.replace(
		ariaInvalidTernaryFrom,
		`[attr.aria-invalid]="validation() !== 'no-validation' && (_valid() ?? validation()) === 'invalid' ? 'true' : undefined"`
	);

	// At least one aria-invalid pattern must have been found
	if (hasAriaInvalid || hasAriaInvalidTernary) {
		const replaced =
			code.includes('_valid() ?? validation()') &&
			code.includes('[attr.aria-invalid]');
		if (!replaced) {
			throw new Error(
				'Signal Forms: aria-invalid replacement failed. ' +
					'The template format may have changed.'
			);
		}
	}

	// Connect _valid to data-custom-validity
	const dataValidityFrom = `[attr.data-custom-validity]="validation()"`;
	const hasDataValidity = code.includes(dataValidityFrom);
	code = code.replace(
		dataValidityFrom,
		`[attr.data-custom-validity]="validation() === 'no-validation' ? 'no-validation' : (_valid() ?? validation())"`
	);
	if (
		hasDataValidity &&
		!code.includes(`'no-validation' : (_valid() ?? validation())`)
	) {
		throw new Error(
			'Signal Forms: data-custom-validity replacement failed. ' +
				'The template format may have changed.'
		);
	}

	// Override hasValidState to consider Signal Forms _valid state
	code = code.replace(
		/hasValidState\(\)\s*\{\s*\n\s*return !!\(this\.validMessage\(\) \?\? this\.validation\(\) === "valid"\);\s*\n\s*\}/,
		`hasValidState() {
    if (this.validation() === 'no-validation') return false;
    return !!(this.validMessage() || this._valid() === 'valid' || this.validation() === "valid");
  }`
	);

	// Inject the validation bridge at the beginning of handleValidation()
	code = code.replace(
		/handleValidation\(\)\s*\{\s*\n/,
		`handleValidation() {
    // validation="no-validation" suppresses ALL validation UI (Signal Forms + native)
    if (this.validation() === 'no-validation') {
      this._valid.set(undefined);${hasValidity ? "\n      this._validity.set('no-validation');" : ''}
      this._invalidMessage.set('');
      this._validMessage.set('');
      // Preserve helper text aria-describedby when validation is suppressed
      if (this.message && stringPropVisible(this.message(), this.showMessage?.())) {
        this._descByIds.set(this._messageId());
      } else {
        this._descByIds.set(undefined);
      }
      return;
    }

    // Signal Forms validation bridge: errors InputSignal has priority
    const signalFormErrors = this.errors();
    if (Array.isArray(signalFormErrors) && signalFormErrors.length > 0) {
      this._descByIds.set(this._invalidMessageId());
      this._invalidMessage.set(
        this.invalidMessage() || signalFormErrors[0].message || this._ref()?.nativeElement?.validationMessage || DEFAULT_INVALID_MESSAGE
      );
      this._validMessage.set('');
      this._valid.set('invalid');${hasValidity ? "\n      this._validity.set('invalid');" : ''}
      if (hasVoiceOver()) {
        this._voiceOverFallback.set(this._invalidMessage());
        void delay(() => this._voiceOverFallback.set(""), 1000);
      }
      return; // Signal Forms errors take priority
    } else if (Array.isArray(signalFormErrors) && signalFormErrors.length === 0 && this._valid() === 'invalid') {
      // Signal Forms provided errors=[] after previous invalid state → now valid
      this._valid.set('valid');${hasValidity ? "\n      this._validity.set('valid');" : ''}
      this._validMessage.set(DEFAULT_VALID_MESSAGE);
      this._invalidMessage.set('');
    }

    // If Signal Forms says "valid" but native validation disagrees, reset _valid
    // so native validation can take over via CSS :user-invalid selectors
    if (this._valid() === 'valid' && this._ref()?.nativeElement?.validity && !this._ref()?.nativeElement?.validity?.valid) {
      this._valid.set(undefined);${hasValidity ? '\n      this._validity.set(undefined);' : ''}
      this._validMessage.set('');
    }
`
	);

	return code;
}

/**
 * Keeps Signal Forms errors in front of the native fallback: `_applyInvalidMessage()`
 * re-reads `validationMessage` after constraint changes and would otherwise replace
 * the message set by the validation bridge in handleValidation().
 */
function injectInvalidMessageGuard(code, componentName) {
	const anchor = /_applyInvalidMessage\(\)\s*\{\s*\n/;
	if (!anchor.test(code)) {
		throw new Error(
			`Signal Forms: _applyInvalidMessage() not found in ${componentName}. ` +
				'Please update the injection logic in configs/plugins/angular/signal-forms.cjs.'
		);
	}
	return code.replace(
		anchor,
		`_applyInvalidMessage() {
    // Signal Forms errors take priority over the native validationMessage
    const signalFormErrors = this.errors();
    if (Array.isArray(signalFormErrors) && signalFormErrors.length > 0) {
      return;
    }
`
	);
}

/**
 * Widens the 'pattern' input to accept RegExp[] from Signal Forms FieldState
 * and adds a helper method to resolve the attribute value.
 */
function injectPatternWidening(code, componentName) {
	const propsType = `${componentName}Props["pattern"]`;

	if (!code.includes(`input<${propsType}>`)) {
		return code;
	}

	// Widen pattern input type
	code = code.replace(
		new RegExp(
			`pattern: InputSignal<${escapeRegExp(propsType)}> =\\n\\s*input<${escapeRegExp(propsType)}>\\(\\)`
		),
		`pattern: InputSignal<${propsType} | readonly RegExp[]> =\n    input<${propsType} | readonly RegExp[]>()`
	);

	// Replace template binding with helper method
	code = code.replace(
		'[attr.pattern]="pattern()"',
		'[attr.pattern]="getPatternAttr()"'
	);
	if (!code.includes('getPatternAttr()')) {
		throw new Error(
			`Signal Forms: [attr.pattern] replacement failed in ${componentName}. ` +
				'The template format may have changed.'
		);
	}

	// Inject helper method before handleValidation
	const patternHelper = [
		'getPatternAttr(): string | undefined {',
		'    const p = this.pattern();',
		"    if (typeof p === 'string') return p || undefined;",
		'    if (Array.isArray(p) && p.length > 0) {',
		'      // Only reflect regexes that are full-match (anchored with ^ and $) to the HTML pattern attribute.',
		'      // Partial-match regexes (e.g. /^https?:\\/\\//) would change semantics because browser patterns',
		'      // implicitly match the entire value (as if wrapped in ^(?:...)$).',
		'      // Additionally, skip regexes with flags (e.g. /i for case-insensitive) because HTML pattern',
		'      // does not support flags — reflecting them would cause a semantics mismatch where Signal Forms',
		'      // considers the value valid but the browser pattern rejects it.',
		"      const fullMatch = p.filter((r: RegExp) => r.source.startsWith('^') && r.source.endsWith('$') && !r.flags);",
		'      if (fullMatch.length === 0) return undefined;',
		'      // Strip anchors since HTML pattern is implicitly anchored',
		"      return fullMatch.map((r: RegExp) => r.source.slice(1, -1)).join('|');",
		'    }',
		'    return undefined;',
		'  }'
	].join('\n  ');

	code = code.replace(
		/handleValidation\(\)\s*\{/,
		// Use a function replacer to avoid $-sign interpretation in the replacement string
		() => `${patternHelper}\n  handleValidation() {`
	);

	return code;
}

/**
 * Injects the value↔values bidirectional sync for components like DBCustomSelect
 * that use 'values' (array) internally but need a 'value' ModelSignal for Signal Forms.
 */
function injectValueAlias(code) {
	// Ensure 'effect' is imported (needed for values→value sync)
	if (
		!code.includes('effect,') &&
		!code.includes('effect }') &&
		!code.includes(', effect')
	) {
		code = code.replace(
			/(\w+),?\s*\} from "@angular\/core";/,
			'$1, effect, } from "@angular/core";'
		);
	}

	// Inject value alias and sync effects after errors input
	code = code.replace(
		'errors = input<readonly {message?: string}[] | undefined>(undefined);',
		`errors = input<readonly {message?: string}[] | undefined>(undefined);

		/** Signal Forms alias — maps to 'values' for FormValueControl duck-typing */
		value = model<any>();

		/**
		 * @internal Tracks the origin of the last write to prevent redundant
		 * re-processing within the same synchronous microtask.
		 * NOTE: The actual infinite-loop prevention relies on Angular's signal
		 * equality check (setting a signal to the same value does not re-notify).
		 * This marker is an optimization to skip unnecessary array conversions.
		 */
		private _syncSource: 'value' | 'values' | 'none' = 'none';

		/** @internal Tracks whether the value alias has been explicitly bound (driven by Signal Forms). */
		private _valueAliasActive = false;

		/** @internal Sync value → values (Signal Forms writes to value) */
		private _syncValueToValues = effect(() => {
			const v = this.value();
			if (this._syncSource === 'values') {
				this._syncSource = 'none';
				return;
			}
			// Only sync when the alias is actively driven (not initial undefined from unbound state)
			if (v === undefined && !this._valueAliasActive) {
				return;
			}
			this._valueAliasActive = true;
			this._syncSource = 'value';
			if (v !== undefined) {
				this.values.set(Array.isArray(v) ? v : v ? [v] : []);
			} else {
				// Reset: undefined clears the selection and resets the sync marker
				// so subsequent user interactions via 'values' are not blocked.
				this.values.set([]);
			}
		});

		/** @internal Sync values → value (CVA/user interaction writes to values) */
		private _syncValuesToValue = effect(() => {
			const vals = this.values();
			if (this._syncSource === 'value') {
				this._syncSource = 'none';
				return;
			}
			this._syncSource = 'values';
			this.value.set(vals ?? []);
		});`
	);

	return code;
}

/** Escapes special regex characters in a string */
function escapeRegExp(string) {
	return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Injects `this.propagateTouched()` and a Signal Forms `touch` output emission
 * into handleBlur() so both legacy CVA and Signal Forms are notified that the
 * control was touched. Without this, Signal Forms' `touched()` signal never
 * becomes true.
 *
 * NOTE: DBCustomSelect has no handleBlur — its touch state is handled separately
 * through CVA's onTouched callback when the dropdown closes. A future improvement
 * could emit touch.emit() on dropdown close for full Signal Forms touched() support.
 */
function injectPropagateTouched(code) {
	// Match handleBlur method and inject propagateTouched + touch.emit() call at the start
	code = code.replace(
		/handleBlur\(event:[^)]+\)\s*\{\n/,
		`handleBlur(event: any) {\n    this.propagateTouched();\n    this.touch.emit();\n`
	);
	return code;
}

/**
 * @type {import('@builder.io/mitosis').MitosisPlugin}
 */
module.exports = () => ({
	code: {
		post: (code, json) => {
			const config = FORM_COMPONENTS[json.name];
			if (!config) return code;

			// 1. Inject duck-typing fields (hidden, errors, @HostBinding)
			code = injectDuckTypingFields(code);

			// 2. Value alias for components using 'values' (e.g. DBCustomSelect)
			if (config.valueAlias) {
				code = injectValueAlias(code);
			}

			// 3. Validation bridge (only for components with handleValidation)
			if (
				!config.skipValidationBridge &&
				code.includes('handleValidation()')
			) {
				code = injectValidationBridge(code);

				// Verify injection succeeded
				if (!code.includes('// Signal Forms validation bridge')) {
					throw new Error(
						`Signal Forms validation bridge was NOT injected into ${json.name}. ` +
							`The handleValidation() format may have changed. ` +
							`Please update the injection logic in configs/plugins/angular/signal-forms.cjs.`
					);
				}

				// 3b. Inject reactive effect to re-trigger validation on errors/validation changes
				code = injectValidationEffect(code);

				// 3c. Keep Signal Forms errors when the native fallback is refreshed
				code = injectInvalidMessageGuard(code, json.name);
			}

			// 4. Pattern type widening (for components with a 'pattern' input)
			if (config.hasPattern) {
				code = injectPatternWidening(code, json.name);
			}

			// 5. Inject propagateTouched() call in handleBlur (CVA touched state)
			code = injectPropagateTouched(code);

			return code;
		}
	}
});

module.exports.injectInvalidMessageGuard = injectInvalidMessageGuard;

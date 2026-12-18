/**
 * Vue default `v-model` Mitosis Plugin
 *
 * A plain `v-model="x"` on a component passes the `modelValue` prop and
 * listens to `update:modelValue`. The checked form components only support
 * `v-model:checked`, so a plain `v-model` used to fall through as an attribute
 * on the root element and was never updated
 * (https://github.com/db-ux-design-system/core-web/issues/2449).
 *
 * For every component listed in `DEFAULT_V_MODEL_COMPONENTS` this plugin:
 *
 * - declares `modelValue` and its `onUpdate:modelValue` listener as props, so
 *   the value is no attribute and Volar types `v-model` correctly. Declaring
 *   the listener as a prop keeps it out of `defineEmits`, which the deprecated
 *   `scripts/post-build/vue.ts` generates from `components.ts`.
 * - reads `<prop> ?? modelValue` instead of the mapped prop, so an explicitly
 *   bound `:<prop>` / `v-model:<prop>` still wins. Only two read shapes are
 *   rewritten: `getBoolean(<prop>, ...)` in the template and `props.<prop>` in
 *   the script. A new template read of another shape (e.g. `:data-x="<prop>"`)
 *   is not rewritten and has to be added here.
 * - passes `true` to `handleFrameworkEventVue`, which then also emits
 *   `update:modelValue`.
 *
 * This table is the single source of truth: the component sources stay
 * untouched. Every transform throws if its anchor is missing, so a changed
 * Mitosis output fails the build instead of silently dropping the feature.
 */
const DEFAULT_V_MODEL_COMPONENTS = {
	DBCheckbox: 'checked',
	DBSwitch: 'checked'
};

const escape = (value) => value.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Replaces every match and throws if there is none.
 */
const replaceRequired = (code, pattern, replacement, what, componentName) => {
	let found = false;
	const result = code.replace(pattern, (...args) => {
		found = true;
		return typeof replacement === 'function'
			? replacement(...args)
			: replacement;
	});

	if (!found) {
		throw new Error(
			`Vue default v-model: could not find ${what} in ${componentName}. ` +
				'The generated Vue format may have changed. ' +
				'Please update configs/plugins/vue/default-v-model.cjs.'
		);
	}

	return result;
};

/**
 * Adds plain `v-model` support to a configured component and returns every
 * other component unchanged.
 *
 * @param code - the generated Vue single-file component
 * @param componentName - the Mitosis component name, e.g. DBCheckbox
 */
const transformDefaultVModel = (code, componentName) => {
	const prop = DEFAULT_V_MODEL_COMPONENTS[componentName];
	if (!prop) return code;

	const scriptStart = code.indexOf('<script');
	if (scriptStart === -1) {
		throw new Error(
			`Vue default v-model: could not find <script> in ${componentName}. ` +
				'Please update configs/plugins/vue/default-v-model.cjs.'
		);
	}

	const p = escape(prop);
	let template = code.slice(0, scriptStart);
	let script = code.slice(scriptStart);

	// The template reads props without `props.`
	template = replaceRequired(
		template,
		new RegExp(String.raw`getBoolean\(\s*${p}\s*,`, 'g'),
		`getBoolean(${prop} ?? modelValue,`,
		`"getBoolean(${prop}," in the template`,
		componentName
	);

	script = replaceRequired(
		script,
		new RegExp(String.raw`props\.${p}\b`, 'g'),
		`(props.${prop} ?? props.modelValue)`,
		`"props.${prop}" in the script`,
		componentName
	);

	script = replaceRequired(
		script,
		/withDefaults\(\s*defineProps<\s*(\w+)\s*>\(\)\s*,\s*\{/,
		(_match, propsType) =>
			`withDefaults(defineProps<${propsType} & {\n` +
			`  modelValue?: ${propsType}["${prop}"];\n` +
			`  "onUpdate:modelValue"?: (value: ${propsType}["${prop}"]) => void;\n` +
			`}>(), {\n  modelValue: undefined,`,
		'"withDefaults(defineProps<...>(), {"',
		componentName
	);

	script = replaceRequired(
		script,
		new RegExp(
			String.raw`handleFrameworkEventVue\(([^;]*?),\s*(["'])${p}\2\s*\)`,
			'g'
		),
		(_match, args, quote) =>
			`handleFrameworkEventVue(${args}, ${quote}${prop}${quote}, true)`,
		`"handleFrameworkEventVue(..., '${prop}')"`,
		componentName
	);

	return template + script;
};

/** @type {import('@builder.io/mitosis').MitosisPlugin} */
module.exports = () => ({
	code: {
		post: (code, json) => transformDefaultVModel(code, json.name)
	}
});

module.exports.transformDefaultVModel = transformDefaultVModel;
module.exports.DEFAULT_V_MODEL_COMPONENTS = DEFAULT_V_MODEL_COMPONENTS;

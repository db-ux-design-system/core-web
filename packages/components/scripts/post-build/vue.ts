import components, { Overwrite } from './components.js';

import { runReplacements } from '../utils';

export default (tmp?: boolean) => {
	const outputFolder = `${tmp ? 'output/tmp' : 'output'}`;
	for (const component of components) {
		const componentName = component.name;
		const componentFolder = component.folder ?? componentName;
		const vueFile = `../../${outputFolder}/vue/src/components/${componentFolder}/${componentName}.vue`;

		try {
			const replacements: Overwrite[] = [
				{
					from: /immediate: true/g,
					to: 'immediate: true,\nflush: "post"'
				},
				{
					from: /:key="undefined"/g,
					to: ''
				},
				/* Mitosis emits the shared `className` prop into the Vue template,
				 * where `class` is the idiomatic name. Vue consumes a declared
				 * `className` as a prop instead of letting it fall through as an
				 * attribute, so reading only `props.class` would silently drop it.
				 * Accepting both keeps `className` working as the models promise it
				 * for every component, not just the few that used to patch this
				 * replacement afterwards. Applied once, to the template occurrence. */
				{
					from: 'className',
					to: 'props.className ?? props.class'
				}
			];

			/* This is a workaround for valid/invalid Messages.
			 *  If a valid/invalid message appears it will use the old this._value,
			 *  so we need to overwrite this._value with the current event.target.value.   */

			if (['select', 'textarea', 'input'].includes(componentName)) {
				replacements.push({
					from: 'if (props.onInput) {',
					to:
						'_value.value = (event.target as any).value;\n' +
						'if (props.onInput) {'
				});
			}

			if (component?.config?.vue?.vModel) {
				const defaultVModel = component.config.vue.defaultVModel;
				const emits = component.config.vue.vModel.map(
					(bin) => `update:${bin.modelValue}`
				);
				if (defaultVModel) {
					emits.push('update:modelValue');
				}

				replacements.push({
					from: 'const props =',
					to: `const emit = defineEmits(${JSON.stringify(emits)})\n\nconst props =`
				});
				replacements.push({
					from: /handleFrameworkEventVue\(\s*\(\)\s*=>\s*\{}\s*?/g,
					to: 'handleFrameworkEventVue(emit'
				});

				/* A plain `v-model` passes `modelValue` and listens to
				 * `update:modelValue`. Declare the prop (otherwise it falls
				 * through as an attribute on the root element) and read it
				 * wherever the mapped prop is read. An explicitly bound
				 * `v-model:<prop>` or `:<prop>` still wins.
				 * https://github.com/db-ux-design-system/core-web/issues/2449 */
				if (defaultVModel) {
					replacements.push(
						{
							from: /withDefaults\(defineProps<(\w+)>\(\),\s*\{/,
							to: `withDefaults(defineProps<$1 & { modelValue?: $1["${defaultVModel}"] }>(), {\n  modelValue: undefined,`
						},
						{
							// <script>
							from: new RegExp(
								String.raw`props\.${defaultVModel}\b`,
								'g'
							),
							to: `(props.${defaultVModel} ?? props.modelValue)`
						},
						{
							// <template>, where props are read without `props.`
							from: new RegExp(
								String.raw`getBoolean\(${defaultVModel},`,
								'g'
							),
							to: `getBoolean(${defaultVModel} ?? modelValue,`
						}
					);
				}
			}

			runReplacements(replacements, component, 'vue', vueFile);
		} catch (error) {
			console.error('Error occurred:', error);
		}
	}
};

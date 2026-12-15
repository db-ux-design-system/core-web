import { describe, expect, it } from 'vitest';

const {
	transformDefaultVModel
	// eslint-disable-next-line @typescript-eslint/no-require-imports
} = require('./default-v-model.cjs');

const generatedComponent = (name: string) => `<template>
  <input
    type="checkbox"
    :checked="getBoolean(checked, 'checked')"
    @change="async (event) => handleChange(event)"
  />
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<${name}Props>(), {
  checked: undefined,
  checkedLabel: undefined,
});
watch(
  () => [props.checked],
  () => {
    if (props.checked != undefined) {
      _ref.value.checked = !!getBoolean(props.checked);
    }
    _label.value = props.checkedLabel;
  }
);
function handleChange(event) {
  handleFrameworkEventVue(() => {}, event, "checked");
}
</script>`;

describe('transformDefaultVModel', () => {
	// https://github.com/db-ux-design-system/core-web/issues/2449
	it('adds plain v-model support to DBCheckbox', () => {
		const result = transformDefaultVModel(
			generatedComponent('DBCheckbox'),
			'DBCheckbox'
		);

		expect(result).toContain(
			`:checked="getBoolean(checked ?? modelValue, 'checked')"`
		);
		expect(result).toContain('modelValue?: DBCheckboxProps["checked"];');
		expect(result).toContain(
			'"onUpdate:modelValue"?: (value: DBCheckboxProps["checked"]) => void;'
		);
		expect(result).toContain('modelValue: undefined,');
		expect(result).toContain('() => [(props.checked ?? props.modelValue)]');
		expect(result).toContain(
			'!!getBoolean((props.checked ?? props.modelValue))'
		);
		expect(result).toContain(
			'handleFrameworkEventVue(() => {}, event, "checked", true)'
		);
	});

	it('adds plain v-model support to DBSwitch', () => {
		const result = transformDefaultVModel(
			generatedComponent('DBSwitch'),
			'DBSwitch'
		);

		expect(result).toContain('modelValue?: DBSwitchProps["checked"];');
		expect(result).toContain(
			'handleFrameworkEventVue(() => {}, event, "checked", true)'
		);
	});

	it('leaves the withDefaults keys and similarly named props untouched', () => {
		const result = transformDefaultVModel(
			generatedComponent('DBCheckbox'),
			'DBCheckbox'
		);

		expect(result).toContain('  checked: undefined,');
		expect(result).toContain('  checkedLabel: undefined,');
		expect(result).toContain('_label.value = props.checkedLabel;');
	});

	it('leaves components without a config untouched', () => {
		const code = generatedComponent('DBInput');

		expect(transformDefaultVModel(code, 'DBInput')).toBe(code);
	});

	it('fails when the generated Vue shape changes', () => {
		const code = generatedComponent('DBCheckbox').replace(
			`getBoolean(checked, 'checked')`,
			'checked'
		);

		expect(() => transformDefaultVModel(code, 'DBCheckbox')).toThrow(
			'The generated Vue format may have changed.'
		);
	});
});

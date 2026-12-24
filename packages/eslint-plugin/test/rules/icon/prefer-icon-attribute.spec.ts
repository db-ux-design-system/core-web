import * as angularTemplateParser from '@angular-eslint/template-parser';
import { RuleTester as AngularRuleTester } from '@angular-eslint/test-utils';
import { RuleTester } from '@typescript-eslint/rule-tester';
import * as vueParser from 'vue-eslint-parser';

import rule from '../../../src/rules/icon/prefer-icon-attribute.js';

const ruleTester = new RuleTester({
	languageOptions: {
		parserOptions: {
			ecmaFeatures: { jsx: true }
		}
	}
});

const angularRuleTester = new AngularRuleTester({
	languageOptions: {
		parser: angularTemplateParser
	}
});

const vueRuleTester = new RuleTester({
	languageOptions: {
		parser: vueParser
	}
});

describe('prefer-icon-attribute', () => {
	ruleTester.run('prefer-icon-attribute', rule, {
		valid: [
			{ code: '<DBButton icon="save">Save</DBButton>' },
			{ code: '<DBInput icon="search" />' },
			{ code: '<div><DBIcon icon="test" /></div>' },
			{ code: '<DBButton>Save</DBButton>' }
		],
		invalid: [
			{
				code: '<DBButton><DBIcon icon="save" /></DBButton>',
				errors: [
					{
						messageId: 'preferAttribute',
						data: { component: 'DBButton' }
					}
				],
				output: '<DBButton icon="save"></DBButton>'
			},
			{
				code: '<DBInput><DBIcon icon="search" /></DBInput>',
				errors: [
					{
						messageId: 'preferAttribute',
						data: { component: 'DBInput' }
					}
				],
				output: '<DBInput icon="search"></DBInput>'
			},
			{
				code: '<DBLink><DBIcon icon="external" /></DBLink>',
				errors: [
					{
						messageId: 'preferAttribute',
						data: { component: 'DBLink' }
					}
				],
				output: '<DBLink icon="external"></DBLink>'
			},
			{
				code: '<DBTag><DBIcon icon="close" /></DBTag>',
				errors: [
					{
						messageId: 'preferAttribute',
						data: { component: 'DBTag' }
					}
				],
				output: '<DBTag icon="close"></DBTag>'
			}
		]
	});

	angularRuleTester.run('prefer-icon-attribute (Angular)', rule, {
		valid: [{ code: '<db-button icon="save">Save</db-button>' }],
		invalid: []
	});

	ruleTester.run(
		'prefer-icon-attribute: only moves a static icon to a parent without icon (React)',
		rule,
		{
			valid: [],
			invalid: [
				{
					code: '<DBButton><DBIcon icon={icon} />Save</DBButton>',
					errors: [{ messageId: 'preferAttribute' }],
					output: null
				},
				{
					code: '<DBButton icon="add"><DBIcon icon="save" />Save</DBButton>',
					errors: [{ messageId: 'preferAttribute' }],
					output: null
				}
			]
		}
	);

	vueRuleTester.run(
		'prefer-icon-attribute: only moves a static icon to a parent without icon (Vue)',
		rule,
		{
			valid: [],
			invalid: [
				{
					code: '<template><DBButton><DBIcon :icon="icon" />Save</DBButton></template>',
					errors: [{ messageId: 'preferAttribute' }],
					output: null
				},
				{
					code: '<template><DBButton icon="add"><DBIcon icon="save" />Save</DBButton></template>',
					errors: [{ messageId: 'preferAttribute' }],
					output: null
				},
				{
					code: '<template><DBButton><DBIcon icon="save" />Save</DBButton></template>',
					errors: [{ messageId: 'preferAttribute' }],
					output: '<template><DBButton icon="save">Save</DBButton></template>'
				}
			]
		}
	);
});

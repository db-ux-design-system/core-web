import * as angularTemplateParser from '@angular-eslint/template-parser';
import { RuleTester as AngularRuleTester } from '@angular-eslint/test-utils';
import { RuleTester } from '@typescript-eslint/rule-tester';
import * as vueParser from 'vue-eslint-parser';

import rule from '../../../src/rules/link/link-external-security.js';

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

describe('link-external-security', () => {
	ruleTester.run('link-external-security', rule, {
		valid: [
			{ code: '<DBLink href="#">Internal link</DBLink>' },
			{
				code: '<DBLink content="external" target="_blank" referrerPolicy="no-referrer">External</DBLink>'
			}
		],
		invalid: [
			{
				code: '<DBLink content="external">External</DBLink>',
				errors: [
					{ messageId: 'missingTargetBlank' },
					{ messageId: 'missingReferrerPolicy' }
				],
				output: [
					'<DBLink content="external" target="_blank">External</DBLink>',
					'<DBLink content="external" target="_blank" referrerPolicy="no-referrer">External</DBLink>'
				]
			},
			{
				code: '<DBLink content="external" target="_blank">External</DBLink>',
				errors: [{ messageId: 'missingReferrerPolicy' }],
				output: '<DBLink content="external" target="_blank" referrerPolicy="no-referrer">External</DBLink>'
			},
			{
				code: '<DBLink content="external" referrerPolicy="no-referrer">External</DBLink>',
				errors: [{ messageId: 'missingTargetBlank' }],
				output: '<DBLink content="external" referrerPolicy="no-referrer" target="_blank">External</DBLink>'
			},
			{
				code: '<DBLink target="_blank">External</DBLink>',
				errors: [{ messageId: 'missingContentExternal' }],
				output: [
					'<DBLink target="_blank" content="external">External</DBLink>',
					'<DBLink target="_blank" content="external" referrerPolicy="no-referrer">External</DBLink>'
				]
			}
		]
	});

	angularRuleTester.run('link-external-security (Angular)', rule, {
		valid: [
			{
				code: '<db-link content="external" target="_blank" referrerPolicy="no-referrer">External</db-link>'
			}
		],
		invalid: []
	});

	ruleTester.run(
		'link-external-security: does not repeat an existing attribute (React)',
		rule,
		{
			valid: [],
			invalid: [
				{
					code: '<DBLink content="external" target="_self" referrerPolicy="no-referrer">External</DBLink>',
					errors: [{ messageId: 'missingTargetBlank' }],
					output: null
				},
				{
					code: '<DBLink content={content} target="_blank">External</DBLink>',
					errors: [{ messageId: 'missingContentExternal' }],
					output: null
				},
				{
					code: '<DBLink content="external" target="_blank" referrerPolicy="">External</DBLink>',
					errors: [{ messageId: 'missingReferrerPolicy' }],
					output: null
				}
			]
		}
	);

	angularRuleTester.run(
		'link-external-security: does not repeat an existing attribute (Angular)',
		rule,
		{
			valid: [],
			invalid: [
				{
					code: '<db-link content="external" target="_self" referrerPolicy="no-referrer">External</db-link>',
					errors: [{ messageId: 'missingTargetBlank' }],
					output: null
				},
				{
					code: '<db-link [content]="content" target="_blank">External</db-link>',
					errors: [{ messageId: 'missingContentExternal' }],
					output: null
				}
			]
		}
	);

	vueRuleTester.run(
		'link-external-security: does not repeat an existing attribute (Vue)',
		rule,
		{
			valid: [],
			invalid: [
				{
					code: '<template><DBLink content="external" target="_self" referrer-policy="no-referrer">External</DBLink></template>',
					errors: [{ messageId: 'missingTargetBlank' }],
					output: null
				},
				{
					code: '<template><DBLink :content="content" target="_blank">External</DBLink></template>',
					errors: [{ messageId: 'missingContentExternal' }],
					output: null
				}
			]
		}
	);
});

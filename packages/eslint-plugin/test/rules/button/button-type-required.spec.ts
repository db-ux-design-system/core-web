import * as angularTemplateParser from '@angular-eslint/template-parser';
import { RuleTester as AngularRuleTester } from '@angular-eslint/test-utils';
import { RuleTester } from '@typescript-eslint/rule-tester';
import * as vueParser from 'vue-eslint-parser';

import rule from '../../../src/rules/button/button-type-required.js';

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

describe('button-type-required', () => {
	ruleTester.run('button-type-required', rule, {
		valid: [
			{
				code: '<DBButton type="button">Save</DBButton>'
			},
			{
				code: '<DBButton type="submit">Submit</DBButton>'
			},
			{
				code: '<DBButton type="reset">Reset</DBButton>'
			},
			{
				code: '<DBButton type="">Empty</DBButton>'
			},
			{
				code: '<div>Not a button</div>'
			}
		],
		invalid: [
			{
				code: '<DBButton>Save</DBButton>',
				errors: [{ messageId: 'missingType' }],
				output: '<DBButton type="submit">Save</DBButton>'
			},
			{
				code: '<DBButton icon="save">Save</DBButton>',
				errors: [{ messageId: 'missingType' }],
				output: '<DBButton icon="save" type="submit">Save</DBButton>'
			},
			{
				code: '<DBButton commandfor="dialog">Toggle</DBButton>',
				errors: [{ messageId: 'missingType' }],
				output: '<DBButton commandfor="dialog" type="button">Toggle</DBButton>'
			},
			{
				code: '<DBButton onClick={open}>Open</DBButton>',
				errors: [{ messageId: 'missingType' }],
				output: '<DBButton onClick={open} type="button">Open</DBButton>'
			}
		]
	});

	angularRuleTester.run('button-type-required (Angular)', rule, {
		valid: [
			{
				code: '<db-button type="button">Save</db-button>'
			},
			{
				code: '<db-button [type]="buttonType">Dynamic</db-button>'
			}
		],
		invalid: [
			{
				code: '<db-button>Save</db-button>',
				errors: [{ messageId: 'missingType' }],
				output: '<db-button type="submit">Save</db-button>'
			},
			{
				code: '<db-button commandfor="dialog">Toggle</db-button>',
				errors: [{ messageId: 'missingType' }],
				output: '<db-button commandfor="dialog" type="button">Toggle</db-button>'
			},
			{
				code: '<db-button (click)="open()">Open</db-button>',
				errors: [{ messageId: 'missingType' }],
				output: '<db-button (click)="open()" type="button">Open</db-button>'
			},
			{
				code: '<db-button (focus)="track()">Save</db-button>',
				errors: [{ messageId: 'missingType' }],
				output: '<db-button (focus)="track()" type="submit">Save</db-button>'
			}
		]
	});

	vueRuleTester.run('button-type-required (Vue)', rule, {
		valid: [
			{
				code: '<template><DBButton type="button">Save</DBButton></template>'
			},
			{
				code: '<template><DBButton :type="buttonType">Dynamic</DBButton></template>'
			}
		],
		invalid: [
			{
				code: '<template><DBButton>Save</DBButton></template>',
				errors: [{ messageId: 'missingType' }],
				output: '<template><DBButton type="submit">Save</DBButton></template>'
			},
			...[
				'@click',
				'v-on:click',
				'@click.stop',
				':onClick',
				'v-bind:onClick'
			].map((listener) => ({
				code: `<template><DBButton ${listener}="open">Open</DBButton></template>`,
				errors: [{ messageId: 'missingType' as const }],
				output: `<template><DBButton ${listener}="open" type="button">Open</DBButton></template>`
			})),
			{
				code: '<template><DBButton @focus="track">Save</DBButton></template>',
				errors: [{ messageId: 'missingType' }],
				output: '<template><DBButton @focus="track" type="submit">Save</DBButton></template>'
			}
		]
	});
});

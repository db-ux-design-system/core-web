export type NestOptions = {
	/**
	 Collapse whitespace inside custom property values, e.g.
	 `var(\n\t--x\n)` becomes `var(--x)`. Values containing quotes or
	 backslashes are left untouched.
	 @default true
	 */
	collapseCustomPropertyWhitespace?: boolean;
	/**
	 Only rewrite a rule when the nested form is at least this many
	 characters shorter than the original.
	 @default 1
	 */
	minSavings?: number;
};

/** A single compound selector with the combinator that precedes it. */
export type SelectorUnit = {
	/** `''` (first unit), `' '`, `'>'`, `'+'` or `'~'` */
	combinator: string;
	compound: string;
};

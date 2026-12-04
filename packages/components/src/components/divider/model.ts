import type {
	EmphasisProps,
	GlobalProps,
	GlobalState,
	MarginProps,
	MaterialProps,
	VibrantContentState,
	WidthProps
} from '../../shared/model';

export const DividerMarginList = ['none', '_'] as const;
export type DividerMarginType = (typeof DividerMarginList)[number];

export const DividerVariantList = ['horizontal', 'vertical'] as const;
export type DividerVariantType = (typeof DividerVariantList)[number];

export type DBDividerDefaultProps = {
	/**
	 * Removes the margin of the divider.
	 */
	margin?: DividerMarginType;
	/**
	 * Changes the orientation of the divider.
	 * A vertical divider takes its height from its container: place it inside a flex or grid container, or give the container a height.
	 */
	variant?: DividerVariantType;
};

export type DBDividerProps = DBDividerDefaultProps &
	GlobalProps &
	Omit<MaterialProps, 'emphasis'> &
	EmphasisProps &
	MarginProps &
	WidthProps;

export type DBDividerDefaultState = VibrantContentState & {};

export type DBDividerState = DBDividerDefaultState & GlobalState;

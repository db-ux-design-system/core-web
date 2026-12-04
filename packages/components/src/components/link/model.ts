import {
	AltStateColorState,
	AltStateMaterialProps,
	AltStateMaterialState,
	ClickEventProps,
	ColorState,
	GlobalProps,
	GlobalState,
	LinkProps,
	MaterialProps,
	RoleProps,
	ShowIconProps,
	TextProps,
	VibrantContentState,
	WrapProps
} from '../../shared/model';

/**
 * `adaptive` is a deprecated alias of `auto` and will be removed with the next
 * major version.
 */
export const LinkVariantList = ['auto', 'adaptive', 'brand', 'inline'] as const;
export type LinkVariantType = (typeof LinkVariantList)[number];

export const LinkSizeList = ['medium', 'small'] as const;
export type LinkSizeType = (typeof LinkSizeList)[number];

export const LinkContentList = ['external', 'internal'] as const;
export type LinkContentType = (typeof LinkContentList)[number];

export type DBLinkDefaultProps = {
	/**
	 * Adds a different arrow after the link to indicate external or internal link
	 */
	content?: LinkContentType;
	/**
	 * Change the size of the link
	 */
	size?: LinkSizeType;
	/**
	 * Change the styling of the link. `inline` will remove the arrow. Defaults to `auto` (`adaptive` is a deprecated alias of `auto`).
	 */
	variant?: LinkVariantType;
};

export type DBLinkProps = DBLinkDefaultProps &
	GlobalProps &
	MaterialProps &
	ClickEventProps<HTMLAnchorElement> &
	LinkProps &
	RoleProps &
	ShowIconProps &
	TextProps &
	WrapProps &
	AltStateMaterialProps;

export type DBLinkDefaultState = VibrantContentState & {
	_getAltStateVibrantContent: () => string | undefined;
};

export type DBLinkState = DBLinkDefaultState &
	GlobalState &
	ColorState &
	AltStateMaterialState &
	AltStateColorState;

import {
	ColorState,
	GlobalProps,
	GlobalState,
	IconProps,
	MaterialProps,
	SemanticProps,
	ShowIconProps,
	SizeProps,
	TextProps,
	VibrantContentState,
	WrapProps
} from '../../shared/model';

export type DBInfotextDefaultProps = {};

export type DBInfotextProps = DBInfotextDefaultProps &
	GlobalProps &
	Pick<MaterialProps, 'color' | 'vibrantContent' | 'emphasis'> &
	SemanticProps &
	IconProps &
	SizeProps &
	ShowIconProps &
	TextProps &
	WrapProps;

export type DBInfotextDefaultState = VibrantContentState & {};

export type DBInfotextState = DBInfotextDefaultState & GlobalState & ColorState;

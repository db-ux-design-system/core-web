import {
	onMount,
	onUpdate,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { ColorType, MaterialType } from '../../shared/model';
import {
	cls,
	getAltStateMaterial,
	getAutoBooleanAsString,
	getAutoValue,
	getBooleanAsString
} from '../../utils';
import { DBCustomButtonProps, DBCustomButtonState } from './model';

useMetadata({});

useDefaultProps<DBCustomButtonProps>({});

export default function DBCustomButton(props: DBCustomButtonProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | null>(null);

	const state = useStore<DBCustomButtonState>({
		initialized: false,
		_material: undefined,
		_color: undefined,
		_hasInput: false,
		/*
		 * A toggle (`<label><input>`) triggers the alt state with `:checked`
		 * (default surface `inverted`). A plain button / link triggers it with
		 * the hover: without alt-state props it renders no alt state, with an
		 * alt-state color the alt-state material defaults to the own material.
		 */
		_getAltStateMaterial: (): MaterialType | undefined => {
			if (state._hasInput && !props.altStateMaterial) {
				return 'inverted';
			}

			if (state._hasInput) {
				return getAutoValue(props.altStateMaterial);
			}

			return getAltStateMaterial(
				props.altStateMaterial,
				state._material,
				props.altStateColor,
				props.altStateVibrantContent
			);
		},
		/*
		 * A toggle shows its color when checked (like a tag), so its alt-state
		 * color defaults to the own color; a button / link has none by default
		 * (its hover uses the own colors).
		 */
		_getAltStateColor: (): ColorType | undefined => {
			if (state._hasInput) {
				return props.altStateColor ?? state._color;
			}

			return props.altStateColor;
		}
	});

	onMount(() => {
		state.initialized = true;
	});

	onUpdate(() => {
		if (state.initialized) {
			const hasInput = !!_ref?.querySelector('input');
			state._hasInput = hasInput;

			if (props.material) {
				state._material = props.material;
			} else if (props.variant === 'brand') {
				state._material = hasInput ? 'filled-1' : 'origin';
			} else if (props.variant === 'ghost') {
				state._material = 'transparent';
			} else if (props.variant === 'filled') {
				state._material = 'semi-transparent';
			} else if (
				props.variant === 'auto' ||
				props.variant === 'adaptive'
			) {
				state._material = undefined;
			} else {
				state._material = 'filled-1';
			}

			if (props.color) {
				state._color = props.color;
			} else if (props.variant === 'brand') {
				state._color = hasInput ? undefined : 'primary';
			} else {
				state._color = undefined;
			}
		}
		// Re-derive when any resolver input changes, not just on init: material,
		// color and variant all feed _material/_color above, so omitting them
		// leaves stale data-* attributes after a prop update.
	}, [_ref, state.initialized, props.material, props.color, props.variant]);

	return (
		<div
			data-material={getAutoValue(state._material)}
			data-adaptive-color={getAutoValue(state._color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-alt-state-material={getAutoValue(state._getAltStateMaterial())}
			data-alt-state-adaptive-color={getAutoValue(
				state._getAltStateColor()
			)}
			data-alt-state-vibrant-content={getAutoBooleanAsString(
				props.altStateVibrantContent,
				'altStateVibrantContent'
			)}
			data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-custom-button', props.className)}
			data-icon={props.iconLeading ?? props.icon}
			data-show-icon={
				getBooleanAsString(props.showIconLeading, 'showIconLeading') ||
				getBooleanAsString(props.showIcon, 'showIcon')
			}
			data-icon-trailing={props.iconTrailing}
			data-show-icon-trailing={getBooleanAsString(
				props.showIconTrailing,
				'showIconTrailing'
			)}
			data-size={props.size}
			data-width={props.width}
			data-variant={props.variant}
			data-no-text={getBooleanAsString(props.noText, 'noText')}>
			{props.children}
		</div>
	);
}

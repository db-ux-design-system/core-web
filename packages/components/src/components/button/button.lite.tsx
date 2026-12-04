import {
	Show,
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
	getBoolean,
	getBooleanAsString
} from '../../utils';
import type { DBButtonProps, DBButtonState } from './model';

useMetadata({
	angular: {
		nativeAttributes: ['disabled']
	}
});

useDefaultProps<DBButtonProps>({});

export default function DBButton(props: DBButtonProps) {
	const _ref = useRef<HTMLButtonElement | any>(null);

	const state = useStore<DBButtonState>({
		getButtonType: () => {
			if (props.type) {
				return props.type;
			} else if (props.onClick) {
				return 'button';
			} else if (props.commandfor) {
				return 'button';
			}
			return 'submit';
		},
		_getMaterial: (): MaterialType | undefined => {
			if (props.material) {
				return props.material;
			}

			if (props.variant === 'brand') {
				return 'origin';
			}

			if (props.variant === 'ghost') {
				return 'transparent';
			}

			if (props.variant === 'filled') {
				return 'semi-transparent';
			}

			if (props.variant === 'auto') {
				return undefined;
			}

			return 'filled-1';
		},
		_getColor: (): ColorType | undefined => {
			if (props.color) {
				return props.color;
			}

			if (props.variant === 'brand') {
				return 'primary';
			}

			return undefined;
		},
		/*
		 * The alt state is triggered by the hover. Without alt-state props the
		 * button renders no alt state and hovers with its own tokens; with an
		 * alt-state color the alt-state material defaults to the own material.
		 */
		_getAltStateMaterial: (): MaterialType | undefined => {
			return getAltStateMaterial(
				props.altStateMaterial,
				state._getMaterial(),
				props.altStateColor,
				props.altStateVibrantContent
			);
		},
		_getAltStateColor: (): ColorType | undefined => {
			return props.altStateColor;
		}
	});

	return (
		<button
			data-material={getAutoValue(state._getMaterial())}
			data-adaptive-color={getAutoValue(state._getColor())}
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
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-button', props.className)}
			type={state.getButtonType()}
			disabled={getBoolean(props.disabled, 'disabled')}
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
			data-wrap={getBooleanAsString(props.wrap, 'wrap')}
			data-no-text={getBooleanAsString(props.noText, 'noText')}
			name={props.name}
			form={props.form}
			formAction={props.formAction ?? props.formaction}
			formEncType={props.formEncType ?? props.formenctype}
			formMethod={props.formMethod ?? props.formmethod}
			formNoValidate={
				getBoolean(props.formNoValidate, 'formNoValidate') ||
				getBoolean(props.formnovalidate, 'formnovalidate') ||
				undefined
			}
			formTarget={props.formTarget ?? props.formtarget}
			value={props.value}
			command={props.command}
			commandfor={props.commandfor}>
			<Show when={props.text}>{props.text}</Show>
			{props.children}
		</button>
	);
}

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
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString
} from '../../utils';
import { DBLinkProps, DBLinkState } from './model';

useMetadata({});

useDefaultProps<DBLinkProps>({});

export default function DBLink(props: DBLinkProps) {
	const _ref = useRef<HTMLAnchorElement | any>(null);

	const state = useStore<DBLinkState>({
		_getColor: (): ColorType | undefined => {
			if (props.color) {
				return props.color;
			}

			if (props.variant === 'brand') {
				return 'primary';
			}

			return undefined;
		},
		_getVibrantContent: () => {
			if (props.vibrantContent !== undefined) {
				return getAutoBooleanAsString(
					props.vibrantContent,
					'vibrantContent'
				);
			}

			// A brand link uses the tinted text color.
			return props.variant === 'brand' ? 'true' : undefined;
		},
		/*
		 * The alt state is triggered by the hover: `informational` (a brand
		 * link keeps its own color) with tinted text, since the alt-state text
		 * of a filled material is not tinted otherwise. The alt-state material
		 * defaults to the own `material`.
		 */
		_getAltStateMaterial: (): MaterialType | undefined => {
			return (
				getAutoValue(props.altStateMaterial) ??
				getAutoValue(props.material)
			);
		},
		_getAltStateColor: (): ColorType | undefined => {
			if (props.altStateColor) {
				return props.altStateColor;
			}

			if (props.variant === 'brand') {
				return 'neutral';
			}

			return 'informational';
		},
		_getAltStateVibrantContent: () => {
			return getAutoBooleanAsString(
				props.altStateVibrantContent ?? true,
				'altStateVibrantContent'
			);
		}
	});

	return (
		<a
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(state._getColor())}
			data-vibrant-content={state._getVibrantContent()}
			data-emphasis={getAutoValue(props.emphasis)}
			data-alt-state-material={state._getAltStateMaterial()}
			data-alt-state-adaptive-color={getAutoValue(
				state._getAltStateColor()
			)}
			data-alt-state-vibrant-content={state._getAltStateVibrantContent()}
			data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-link', props.className)}
			href={props.href}
			target={props.target}
			rel={props.rel}
			role={props.role}
			referrerPolicy={props.referrerpolicy ?? props.referrerPolicy}
			hrefLang={props.hreflang}
			aria-disabled={getBooleanAsString(props.disabled, 'disabled')}
			tabIndex={props.disabled ? -1 : 0}
			data-size={props.size}
			data-show-icon-trailing={getBooleanAsString(
				props.showIcon ?? true,
				'showIcon'
			)}
			data-variant={props.variant}
			data-content={props.content || 'internal'}
			data-wrap={getBooleanAsString(props.wrap, 'wrap')}>
			<Show when={props.text}>{props.text}</Show>
			{props.children}
		</a>
	);
}

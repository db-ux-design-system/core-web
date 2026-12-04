import {
	onMount,
	onUpdate,
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { DEFAULT_LABEL } from '../../shared/constants';
import { ColorType, MaterialType } from '../../shared/model';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBooleanAsString
} from '../../utils';
import { DBBadgeProps, DBBadgeState } from './model';

useMetadata({});

useDefaultProps<DBBadgeProps>({});

export default function DBBadge(props: DBBadgeProps) {
	const _ref = useRef<HTMLSpanElement | any>(null);
	const state = useStore<DBBadgeState>({
		_hasMounted: false,
		_getMaterial: (): MaterialType | undefined => {
			if (props.material) {
				return props.material;
			}

			if (props.emphasis === 'strong') {
				return 'vibrant';
			}

			// `emphasis="weak"` (default)
			return 'filled-3';
		},
		_getColor: (): ColorType | undefined => {
			if (props.color) {
				return props.color;
			}

			if (props.semantic === 'informational') {
				return 'informational';
			}

			if (props.semantic === 'critical') {
				return 'critical';
			}

			if (props.semantic === 'warning') {
				return 'warning';
			}

			if (props.semantic === 'successful') {
				return 'successful';
			}

			return 'neutral';
		}
	});

	onMount(() => {
		state._hasMounted = true;
	});

	onUpdate(() => {
		if (_ref && state._hasMounted) {
			if (props.placement?.startsWith('corner')) {
				let parent = _ref.parentElement;

				if (parent && parent.localName.includes('badge')) {
					// Angular workaround
					parent = parent.parentElement;
				}

				if (parent) {
					parent.dataset['hasBadge'] = 'true';
				}
			}
		}
	}, [_ref, state._hasMounted]);

	return (
		<span
			data-material={getAutoValue(state._getMaterial())}
			data-adaptive-color={getAutoValue(state._getColor())}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={props.emphasis}
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-badge', props.className)}
			data-semantic={props.semantic}
			data-size={props.size}
			data-placement={props.placement}
			data-wrap={getBooleanAsString(props.wrap, 'wrap')}
			data-label={
				props.placement?.startsWith('corner') &&
				(props.label ?? DEFAULT_LABEL)
			}>
			<Show when={props.text}>{props.text}</Show>
			{props.children}
		</span>
	);
}

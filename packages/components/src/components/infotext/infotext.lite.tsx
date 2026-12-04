import {
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { ColorType } from '../../shared/model';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBooleanAsString
} from '../../utils';
import { DBInfotextProps, DBInfotextState } from './model';

useMetadata({});

useDefaultProps<DBInfotextProps>({});

export default function DBInfotext(props: DBInfotextProps) {
	const _ref = useRef<HTMLSpanElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBInfotextState>({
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
		},
		_getVibrantContent: () => {
			// An infotext is tinted by default.
			return getAutoBooleanAsString(
				props.vibrantContent ?? true,
				'vibrantContent'
			);
		}
	});
	// jscpd:ignore-end

	return (
		<span
			data-adaptive-color={getAutoValue(state._getColor())}
			data-vibrant-content={state._getVibrantContent()}
			data-emphasis={getAutoValue(props.emphasis)}
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-infotext', props.className)}
			data-icon={props.icon}
			data-semantic={props.semantic}
			data-size={props.size}
			data-wrap={getBooleanAsString(props.wrap, 'wrap')}
			data-show-icon-leading={getBooleanAsString(
				props.showIcon ?? true,
				'showIcon'
			)}>
			<Show when={props.text}>{props.text}</Show>
			{props.children}
		</span>
	);
}

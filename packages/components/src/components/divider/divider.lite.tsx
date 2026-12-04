import {
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBDividerProps, DBDividerState } from './model';

useMetadata({});

useDefaultProps<DBDividerProps>({});

export default function DBDivider(props: DBDividerProps) {
	const _ref = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBDividerState>({
		_getVibrantContent: () => {
			if (props.vibrantContent !== undefined) {
				return getAutoBooleanAsString(
					props.vibrantContent,
					'vibrantContent'
				);
			}

			// A strong divider uses the tinted color.
			return props.emphasis === 'strong' ? 'true' : undefined;
		}
	});

	// jscpd:ignore-end

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={state._getVibrantContent()}
			data-emphasis={props.emphasis}
			data-margin={props.margin}
			data-variant={props.variant}
			data-width={props.width}
			class={cls('db-divider', props.className)}
		/>
	);
}

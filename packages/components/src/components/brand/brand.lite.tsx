import {
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { DEFAULT_ICON } from '../../shared/constants';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBooleanAsString
} from '../../utils';
import { DBBrandProps, DBBrandState } from './model';

useMetadata({});

useDefaultProps<DBBrandProps>({});

/**
 * @deprecated Use DBControlPanelBrand instead
 */
export default function DBBrand(props: DBBrandProps) {
	const _ref = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBBrandState>({});
	// jscpd:ignore-end

	return (
		<div
			ref={_ref}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-icon={props.hideLogo ? 'none' : (props.icon ?? DEFAULT_ICON)}
			data-show-icon={getBooleanAsString(props.showIcon, 'showIcon')}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-brand', props.className)}>
			{props.children}
			<Show when={props.text}>{props.text}</Show>
		</div>
	);
}

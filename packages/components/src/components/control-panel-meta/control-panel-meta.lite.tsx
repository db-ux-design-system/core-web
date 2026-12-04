import {
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { MaterialType } from '../../shared/model';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBControlPanelMetaProps, DBControlPanelMetaState } from './model';

useMetadata({});

useDefaultProps<DBControlPanelMetaProps>({});

export default function DBControlPanelMeta(props: DBControlPanelMetaProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | any>(null);
	const state = useStore<DBControlPanelMetaState>({
		_getMaterial: (): MaterialType | undefined => {
			return props.material ?? 'filled-2';
		}
	});

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(state._getMaterial())}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-control-panel-meta', props.className)}>
			{props.children}
		</div>
	);
}

import { useDefaultProps, useMetadata, useRef } from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBDialogFooterProps } from './model';

useMetadata({});

useDefaultProps<DBDialogFooterProps>({});

export default function DBDialogFooter(props: DBDialogFooterProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | any>(null);

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-dialog-footer', props.className)}>
			{props.children}
		</div>
	);
}

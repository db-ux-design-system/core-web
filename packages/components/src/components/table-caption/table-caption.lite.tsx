import { useDefaultProps, useMetadata, useRef } from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBTableCaptionProps } from './model';

useMetadata({});

useDefaultProps<DBTableCaptionProps>({});

export default function DBTableCaption(props: DBTableCaptionProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLTableCaptionElement | any>(null);
	return (
		<caption
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-table-caption', props.className)}>
			{props.children}
		</caption>
	);
}

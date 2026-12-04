import { useDefaultProps, useMetadata, useRef } from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBFooterContentProps } from './model';

useMetadata({});
useDefaultProps<DBFooterContentProps>({});

export default function DBFooterContent(props: DBFooterContentProps) {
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
			class={cls('db-footer-content', props.className)}>
			<div class="db-footer-container">{props.children}</div>
		</div>
	);
}

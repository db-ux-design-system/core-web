import { useDefaultProps, useMetadata, useRef } from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBCustomSelectListProps } from './model';

useMetadata({});

useDefaultProps<DBCustomSelectListProps>({});

export default function DBCustomSelectList(props: DBCustomSelectListProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | any>(null);

	return (
		<div
			role={props.multiple ? 'group' : 'radiogroup'}
			aria-label={props.label}
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			className={cls('db-custom-select-list', props.className)}>
			<ul>{props.children}</ul>
		</div>
	);
}

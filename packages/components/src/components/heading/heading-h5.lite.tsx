import {
	Show,
	useDefaultProps,
	useMetadata,
	useRef
} from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBHeadingH5Props } from './model';

useMetadata({});

useDefaultProps<DBHeadingH5Props>({});

export default function DBHeadingH5(props: DBHeadingH5Props) {
	const _ref = useRef<HTMLHeadingElement | any>(null);

	return (
		<h5
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-heading', props.className)}
			data-visual-size={props.visualSize}
			data-font-weight={props.fontWeight}>
			<Show when={props.text}>{props.text}</Show>
			{props.children}
		</h5>
	);
}

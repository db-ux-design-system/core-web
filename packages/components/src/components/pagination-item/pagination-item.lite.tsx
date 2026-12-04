import { Show, useMetadata, useRef } from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import type { DBPaginationItemProps } from './model';

useMetadata({});

export default function DBPaginationItem(props: DBPaginationItemProps) {
	const _ref = useRef<HTMLLIElement | any>(null);

	return (
		<li
			id={props.id ?? props.propOverrides?.id}
			ref={_ref}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-pagination-item', props.className)}>
			<Show when={props.text} else={props.children}>
				<button type="button">{props.text}</button>
			</Show>
		</li>
	);
}

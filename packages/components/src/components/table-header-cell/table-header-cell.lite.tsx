import {
	Show,
	useDefaultProps,
	useMetadata,
	useRef
} from '@builder.io/mitosis';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBooleanAsString,
	getNumber
} from '../../utils';
import { DBTableHeaderCellProps } from './model';

useMetadata({});

useDefaultProps<DBTableHeaderCellProps>({});

export default function DBTableHeaderCell(props: DBTableHeaderCellProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLTableCellElement | any>(null);
	return (
		<th
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-table-header-cell', props.className)}
			data-horizontal-alignment={props.horizontalAlignment}
			data-vertical-alignment={props.verticalAlignment}
			data-no-text={getBooleanAsString(props.noText)}
			scope={props.scope}
			colSpan={getNumber(props.colSpan, props.colspan)}
			rowSpan={getNumber(props.rowSpan, props.rowspan)}
			headers={props.headers}
			abbr={props.abbr}>
			<Show when={props.text} else={props.children}>
				{props.text}
			</Show>
		</th>
	);
}

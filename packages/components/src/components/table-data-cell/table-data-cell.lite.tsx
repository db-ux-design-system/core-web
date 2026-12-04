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
	getNumber
} from '../../utils';
import { DBTableDataCellProps } from './model';

useMetadata({});

useDefaultProps<DBTableDataCellProps>({});

export default function DBTableDataCell(props: DBTableDataCellProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLTableCellElement | any>(null);
	return (
		<td
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-table-data-cell', props.className)}
			data-horizontal-alignment={props.horizontalAlignment}
			data-vertical-alignment={props.verticalAlignment}
			colSpan={getNumber(props.colSpan, props.colspan)}
			rowSpan={getNumber(props.rowSpan, props.rowspan)}
			headers={props.headers}>
			<Show when={props.text} else={props.children}>
				{props.text}
			</Show>
		</td>
	);
}

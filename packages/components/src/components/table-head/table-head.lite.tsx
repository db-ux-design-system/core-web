import {
	For,
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue, uuid } from '../../utils';
import { DBTableRowCell, DBTableRowProps } from '../table-row/model';
import DBTableRow from '../table-row/table-row.lite';
import { DBTableHeadProps, DBTableHeadState } from './model';

useMetadata({});

useDefaultProps<DBTableHeadProps>({});

export default function DBTableHead(props: DBTableHeadProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLTableSectionElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBTableHeadState>({
		getCells: (cells?: DBTableRowCell[]) => {
			return cells?.map((cell) => ({
				...cell,
				headerCell: true
			}));
		}
	});
	// jscpd:ignore-end

	return (
		<thead
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-table-head', props.className)}>
			<Show when={props.rows} else={props.children}>
				<For each={props.rows}>
					{(row: DBTableRowProps, index: number) => (
						<DBTableRow
							key={`${row.id ?? props.id ?? uuid()}-table-head-row-${index}`}
							cells={state.getCells(row.cells)}
							className={row.className ?? row.class}
							subHeaderEmphasis={row.subHeaderEmphasis}
							interactive={row.interactive}
							id={row.id}
						/>
					)}
				</For>
			</Show>
		</thead>
	);
}

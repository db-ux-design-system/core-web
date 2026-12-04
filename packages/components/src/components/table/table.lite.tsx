import {
	onUnMount,
	onUpdate,
	Show,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import {
	cls,
	delay,
	getAutoBooleanAsString,
	getAutoValue,
	getBooleanAsString
} from '../../utils';
import DBTableBody from '../table-body/table-body.lite';
import DBTableFooter from '../table-footer/table-footer.lite';
import DBTableHead from '../table-head/table-head.lite';
import { DBTableData, DBTableProps, DBTableState } from './model';

useMetadata({});

useDefaultProps<DBTableProps>({});

export default function DBTable(props: DBTableProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLTableElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBTableState>({
		_data: undefined,
		_style: undefined,
		_zebraObserver: undefined,
		convertData: (): DBTableData => {
			try {
				if (typeof props.data === 'string') {
					return JSON.parse(props.data as string);
				}

				return props.data as DBTableData;
			} catch (error) {
				console.error(error);
			}

			return {};
		},
		syncZebra: () => {
			if (!_ref) {
				return;
			}

			const table = _ref as HTMLTableElement;
			const rows = table.querySelectorAll<HTMLElement>(
				':scope > tbody > tr, :scope > tbody > db-table-row > tr'
			);

			rows.forEach((row, index) => {
				/* Stripe every second row with a filled-2 surface. Odd rows
				 * (0-based even index + 1) stay on the base material. */
				if (index % 2 === 1) {
					row.dataset['material'] = 'filled-2';
				} else {
					delete row.dataset['material'];
				}
			});
		},
		setupZebraObserver: () => {
			if (!_ref) {
				return;
			}

			const observer = new MutationObserver(() => {
				state.syncZebra();
			});
			observer.observe(_ref, { childList: true, subtree: true });
			state._zebraObserver = observer;
		}
	});

	// jscpd:ignore-end

	onUpdate(() => {
		if (props.data) {
			state._data = state.convertData();
		} else {
			state._data = undefined;
		}
	}, [props.data]);

	onUpdate(() => {
		if (_ref && props.mobileVariant === 'list') {
			// Delay for angular
			void delay(() => {
				const table = _ref as HTMLTableElement;
				if (!table) return;

				const headerCells = table.querySelectorAll('thead tr th');
				if (headerCells.length) {
					const otherRows = table.querySelectorAll<HTMLElement>(
						':is(tbody,tfoot) tr'
					);
					otherRows.forEach((row) => {
						const cells =
							row.querySelectorAll<HTMLElement>(':is(td,th)');
						cells.forEach((cell, index) => {
							const headerCell = headerCells[index];
							// A noText header is for screen readers only, so its text must not show up as visual label inside the cells
							if (
								headerCell?.getAttribute('data-no-text') ===
								'true'
							) {
								cell.removeAttribute('data-header');
							} else if (headerCell) {
								// Use only direct text nodes to avoid including text from nested elements (e.g. sort buttons)
								const directText = Array.from(
									headerCell.childNodes
								)
									.filter(
										(node) =>
											node.nodeType === Node.TEXT_NODE
									)
									.map((node) => node.textContent?.trim())
									.filter(Boolean)
									.join(' ');
								if (directText) {
									cell.dataset['header'] = directText;
								}
							}
						});
					});
				}
			}, 1);
		}
	}, [props.mobileVariant, _ref, state._data]);

	onUpdate(() => {
		if (props.columnSizes) {
			const columnStyles: any = {};
			Object.entries(props.columnSizes!).forEach(([key, value]) => {
				columnStyles[`--db-table-column-size-${key}`] = value;
			});

			state._style = columnStyles;
		} else {
			state._style = undefined;
		}
	}, [props.columnSizes]);

	onUpdate(() => {
		// Zebra striping is applied by walking the rows and tagging every
		// second one with `data-material="filled-2"`, plus an observer to keep
		// it in sync when rows change. Other variants (e.g. `flat`) leave the
		// row materials to the consumer, so the observer only runs for zebra.
		state._zebraObserver?.disconnect();
		state._zebraObserver = undefined;

		if (_ref && props.variant === 'zebra') {
			// Delay for angular
			void delay(() => {
				state.syncZebra();
				state.setupZebraObserver();
			}, 1);
		}
	}, [props.variant, _ref, state._data]);

	onUnMount(() => {
		state._zebraObserver?.disconnect();
		state._zebraObserver = undefined;
	});

	return (
		<div
			class={cls('db-table', props.className)}
			style={state._style}
			data-width={props.width}
			data-size={props.size}
			data-divider={props.divider}
			data-variant={props.variant}
			data-mobile-variant={props.mobileVariant}
			data-show-caption={getBooleanAsString(props.showCaption)}
			data-sticky-header={props.stickyHeader}>
			<table
				ref={_ref}
				id={props.id ?? props.propOverrides?.id}
				data-material={getAutoValue(props.material)}
				data-adaptive-color={getAutoValue(props.color)}
				data-vibrant-content={getAutoBooleanAsString(
					props.vibrantContent,
					'vibrantContent'
				)}
				data-emphasis={getAutoValue(props.emphasis)}>
				<Show when={props.captionPlain} else={<Slot name="caption" />}>
					<caption>{props.captionPlain}</caption>
				</Show>
				<Show when={state._data} else={props.children}>
					<Show when={state._data?.header}>
						<DBTableHead rows={state._data?.header} />
					</Show>
					<Show when={state._data?.body}>
						<DBTableBody rows={state._data?.body} />
					</Show>
					<Show when={state._data?.footer}>
						<DBTableFooter rows={state._data?.footer} />
					</Show>
				</Show>
			</table>
		</div>
	);
}

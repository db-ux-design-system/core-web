import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBButton from '../../button/button.lite';
import DBDrawerHeader from '../../drawer-header/drawer-header.lite';
import DBDrawer from '../../drawer/drawer.lite';
import DBTableBody from '../../table-body/table-body.lite';
import DBTableDataCell from '../../table-data-cell/table-data-cell.lite';
import DBTableHead from '../../table-head/table-head.lite';
import DBTableHeaderCell from '../../table-header-cell/table-header-cell.lite';
import DBTableRow from '../../table-row/table-row.lite';
import DBTable from '../table.lite';
import { StorybookTableArgTypes } from './_table.arg.types';

useMetadata({
	storybookTitle: 'Table in Drawer',
	storybookNames: ['Table in Drawer'],
	storybookArgTypes: StorybookTableArgTypes
});

/*
 * The drawer sits in a cell of the outer table, so its table is a DOM
 * descendant of the outer one. It keeps its own variant and divider: the
 * outer table is the default variant with `divider="both"` and its own
 * `columnSizes` for two columns, the table in the drawer is `spaced` without
 * a divider and has three columns. It looks like a standalone one.
 */
export default function TableInDrawer() {
	const state = useStore({
		columnSizes: { 0: '1fr', 1: '3fr' }
	});

	return (
		<Fragment>
			<DBTable
				divider="both"
				captionPlain="Outer table"
				columnSizes={state.columnSizes}>
				<DBTableHead>
					<DBTableRow>
						<DBTableHeaderCell scope="col">
							Number
						</DBTableHeaderCell>
						<DBTableHeaderCell scope="col">
							Details
						</DBTableHeaderCell>
					</DBTableRow>
				</DBTableHead>
				<DBTableBody>
					<DBTableRow>
						<DBTableDataCell>34621 234</DBTableDataCell>
						<DBTableDataCell>
							<DBButton
								command="show-modal"
								commandfor="table-in-drawer"
								variant="ghost">
								Show details
							</DBButton>
							<DBDrawer
								propOverrides={{ id: 'table-in-drawer' }}
								containerSize="medium"
								header={
									<DBDrawerHeader closeButtonText="Close">
										<h2>Details</h2>
									</DBDrawerHeader>
								}>
								<DBTable
									variant="spaced"
									divider="none"
									captionPlain="Table in drawer">
									<DBTableHead>
										<DBTableRow>
											<DBTableHeaderCell scope="col">
												Lorem
											</DBTableHeaderCell>
											<DBTableHeaderCell scope="col">
												Ipsum
											</DBTableHeaderCell>
											<DBTableHeaderCell scope="col">
												Dolor
											</DBTableHeaderCell>
										</DBTableRow>
									</DBTableHead>
									<DBTableBody>
										<DBTableRow>
											<DBTableDataCell>
												Dolor sit amet
											</DBTableDataCell>
											<DBTableDataCell>
												Consectetur
											</DBTableDataCell>
											<DBTableDataCell>
												Adipiscing
											</DBTableDataCell>
										</DBTableRow>
										<DBTableRow>
											<DBTableDataCell>
												Sed do eiusmod
											</DBTableDataCell>
											<DBTableDataCell>
												Tempor incididunt
											</DBTableDataCell>
											<DBTableDataCell>
												Ut labore
											</DBTableDataCell>
										</DBTableRow>
										<DBTableRow>
											<DBTableDataCell>
												Ut labore et
											</DBTableDataCell>
											<DBTableDataCell>
												Dolore magna
											</DBTableDataCell>
											<DBTableDataCell>
												Aliqua
											</DBTableDataCell>
										</DBTableRow>
										<DBTableRow>
											<DBTableDataCell>
												Ut enim ad
											</DBTableDataCell>
											<DBTableDataCell>
												Minim veniam
											</DBTableDataCell>
											<DBTableDataCell>
												Quis nostrud
											</DBTableDataCell>
										</DBTableRow>
									</DBTableBody>
								</DBTable>
							</DBDrawer>
						</DBTableDataCell>
					</DBTableRow>
					<DBTableRow>
						<DBTableDataCell>34621 235</DBTableDataCell>
						<DBTableDataCell>No details</DBTableDataCell>
					</DBTableRow>
					<DBTableRow>
						<DBTableDataCell>34621 236</DBTableDataCell>
						<DBTableDataCell>No details</DBTableDataCell>
					</DBTableRow>
				</DBTableBody>
			</DBTable>
		</Fragment>
	);
}

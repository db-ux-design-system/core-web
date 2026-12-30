import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import TableColumnCount from '../examples/column-count.example.lite';
import TableComplex from '../examples/complex.example.lite';
import TableContent from '../examples/content.example.lite';
import TableDensity from '../examples/density.example.lite';
import TableDivider from '../examples/divider.example.lite';
import TableExpandableRow from '../examples/expandable-row.example.lite';
import TableHorizontalAlignment from '../examples/horizontal-alignment.example.lite';
import TableInteractiveRow from '../examples/interactive-row.example.lite';
import TableMobileVariantListDivider from '../examples/mobile-variant-list-divider.example.lite';
import TableMobileVariant from '../examples/mobile-variant.example.lite';
import TableShowCaption from '../examples/show-caption.example.lite';
import TableSize from '../examples/size.example.lite';
import TableStickyHeader from '../examples/sticky-header.example.lite';
import TableSubHeaderEmphasis from '../examples/sub-header-emphasis.example.lite';
import TableInDrawer from '../examples/table-in-drawer.example.lite';
import TableText from '../examples/text.example.lite';
import TableVariant from '../examples/variant.example.lite';
import TableVerticalAlignment from '../examples/vertical-alignment.example.lite';
import TableWidth from '../examples/width.example.lite';

export default function TableShowcase() {
	return (
		<ContainerWrapperShowcase title="DBTable">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<TableDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Content">
				<CardWrapperShowcase>
					<TableContent />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Size">
				<CardWrapperShowcase>
					<TableSize />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Width">
				<CardWrapperShowcase>
					<TableWidth />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Divider">
				<CardWrapperShowcase>
					<TableDivider />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Sub Header Emphasis">
				<CardWrapperShowcase>
					<TableSubHeaderEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Show Caption">
				<CardWrapperShowcase>
					<TableShowCaption />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Horizontal Alignment">
				<CardWrapperShowcase>
					<TableHorizontalAlignment />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Vertical Alignment">
				<CardWrapperShowcase>
					<TableVerticalAlignment />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Variant">
				<CardWrapperShowcase>
					<TableVariant />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Mobile Variant">
				<CardWrapperShowcase>
					<TableMobileVariant />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Sticky Header">
				<CardWrapperShowcase>
					<TableStickyHeader />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Interactive Row">
				<CardWrapperShowcase>
					<TableInteractiveRow />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Complex Example">
				<CardWrapperShowcase>
					<TableComplex />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Column Count">
				<CardWrapperShowcase>
					<TableColumnCount />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Text">
				<CardWrapperShowcase>
					<TableText />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Expandable Row">
				<CardWrapperShowcase>
					<TableExpandableRow />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Mobile Variant List Divider">
				<CardWrapperShowcase>
					<TableMobileVariantListDivider />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Table in Drawer">
				<CardWrapperShowcase>
					<TableInDrawer />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

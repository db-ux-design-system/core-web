import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import AccordionItemDensity from '../examples/density.example.lite';
import AccordionItemDisabled from '../examples/disabled.example.lite';
import AccordionItemHeader from '../examples/header.example.lite';
import AccordionItemOpen from '../examples/open.example.lite';

export default function AccordionItemShowcase() {
	return (
		<ContainerWrapperShowcase title="DBAccordionItem">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<AccordionItemDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Disabled">
				<CardWrapperShowcase>
					<AccordionItemDisabled />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Open">
				<CardWrapperShowcase>
					<AccordionItemOpen />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Header">
				<CardWrapperShowcase>
					<AccordionItemHeader />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

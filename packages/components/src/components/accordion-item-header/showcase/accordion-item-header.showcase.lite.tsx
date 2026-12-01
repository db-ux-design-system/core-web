import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import AccordionItemHeaderExample from '../examples/example.example.lite';
import AccordionItemHeaderIcons from '../examples/icons.example.lite';
import AccordionItemHeaderSlots from '../examples/slots.example.lite';

export default function AccordionItemHeaderShowcase() {
	return (
		<ContainerWrapperShowcase title="DBAccordionItemHeader">
			<LinkWrapperShowcase exampleName="Example">
				<CardWrapperShowcase>
					<AccordionItemHeaderExample />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Slots">
				<CardWrapperShowcase>
					<AccordionItemHeaderSlots />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Icons">
				<CardWrapperShowcase>
					<AccordionItemHeaderIcons />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

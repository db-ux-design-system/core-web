import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import AccordionBehavior from '../examples/behavior.example.lite';
import AccordionChevronPosition from '../examples/chevron-position.example.lite';
import AccordionDensity from '../examples/density.example.lite';
import AccordionDisabled from '../examples/disabled.example.lite';
import AccordionInteractionAction from '../examples/interaction-action.example.lite';
import AccordionInteractionChevron from '../examples/interaction-chevron.example.lite';
import AccordionInteractionHeader from '../examples/interaction-header.example.lite';
import AccordionInteractionInitOpen from '../examples/interaction-init-open.example.lite';
import AccordionInteractionNested from '../examples/interaction-nested.example.lite';
import AccordionVariant from '../examples/variant.example.lite';

export default function AccordionShowcase() {
	return (
		<ContainerWrapperShowcase title="DBAccordion">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<AccordionDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Variant">
				<CardWrapperShowcase>
					<AccordionVariant />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Behavior">
				<CardWrapperShowcase>
					<AccordionBehavior />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Disabled">
				<CardWrapperShowcase>
					<AccordionDisabled />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Init Open">
				<CardWrapperShowcase>
					<AccordionInteractionInitOpen />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Action">
				<CardWrapperShowcase>
					<AccordionInteractionAction />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Nested">
				<CardWrapperShowcase>
					<AccordionInteractionNested />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Header">
				<CardWrapperShowcase>
					<AccordionInteractionHeader />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Chevron Position">
				<CardWrapperShowcase>
					<AccordionChevronPosition />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Chevron">
				<CardWrapperShowcase>
					<AccordionInteractionChevron />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

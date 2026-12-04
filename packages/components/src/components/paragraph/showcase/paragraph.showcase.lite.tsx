import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import ParagraphAdaptiveEmphasis from '../examples/adaptive-emphasis.example.lite';
import ParagraphAttributeForwarding from '../examples/attribute-forwarding.example.lite';
import ParagraphSizes from '../examples/sizes.example.lite';

export default function ParagraphShowcase() {
	return (
		<ContainerWrapperShowcase title="DBParagraph">
			<div class="paragraph-showcase" data-text-spacing="false">
				<LinkWrapperShowcase exampleName="Sizes">
					<CardWrapperShowcase>
						<ParagraphSizes />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Forwarded Attributes">
					<CardWrapperShowcase>
						<ParagraphAttributeForwarding />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
			</div>
			<LinkWrapperShowcase exampleName="Adaptive Emphasis">
				<CardWrapperShowcase>
					<ParagraphAdaptiveEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import HeadingAdaptiveEmphasis from '../examples/adaptive-emphasis.example.lite';
import HeadingAsSize from '../examples/as-size.example.lite';
import HeadingAttributeForwarding from '../examples/attribute-forwarding.example.lite';
import HeadingDensity from '../examples/density.example.lite';
import HeadingFontWeight from '../examples/font-weight.example.lite';
import HeadingInteraction from '../examples/interaction.example.lite';
import HeadingSemanticLevels from '../examples/semantic-levels.example.lite';
import HeadingSizes from '../examples/sizes.example.lite';
import HeadingSlots from '../examples/slots.example.lite';

export default function HeadingShowcase() {
	return (
		<ContainerWrapperShowcase title="DBHeading">
			<div class="heading-showcase" data-text-spacing="false">
				<LinkWrapperShowcase exampleName="Semantic Levels And Default Mapping">
					<CardWrapperShowcase>
						<HeadingSemanticLevels />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Visual Sizes">
					<CardWrapperShowcase>
						<HeadingSizes />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Semantic And Visual Decoupling">
					<CardWrapperShowcase>
						<HeadingAsSize />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Font Weight">
					<CardWrapperShowcase>
						<HeadingFontWeight />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Density">
					<CardWrapperShowcase>
						<HeadingDensity />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Forwarded Heading Attributes">
					<CardWrapperShowcase>
						<HeadingAttributeForwarding />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Start And End Slot">
					<CardWrapperShowcase>
						<HeadingSlots />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
				<LinkWrapperShowcase exampleName="Interaction">
					<CardWrapperShowcase>
						<HeadingInteraction />
					</CardWrapperShowcase>
				</LinkWrapperShowcase>
			</div>
			<LinkWrapperShowcase exampleName="Adaptive Emphasis">
				<CardWrapperShowcase>
					<HeadingAdaptiveEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

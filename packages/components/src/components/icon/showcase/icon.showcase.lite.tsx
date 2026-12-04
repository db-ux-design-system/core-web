import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import IconAdaptiveEmphasis from '../examples/adaptive-emphasis.example.lite';
import IconDensity from '../examples/density.example.lite';
import IconVariant from '../examples/variant.example.lite';

export default function IconShowcase() {
	return (
		<ContainerWrapperShowcase title="DBIcon">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<IconDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Variant">
				<CardWrapperShowcase>
					<IconVariant />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Emphasis">
				<CardWrapperShowcase>
					<IconAdaptiveEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

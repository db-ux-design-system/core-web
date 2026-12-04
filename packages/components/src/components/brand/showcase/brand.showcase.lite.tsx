import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import BrandAdaptiveEmphasis from '../examples/adaptive-emphasis.example.lite';
import BrandDensity from '../examples/density.example.lite';
import BrandVariants from '../examples/variants.example.lite';

export default function BrandShowcase() {
	return (
		<ContainerWrapperShowcase title="DBBrand">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<BrandDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Variants">
				<CardWrapperShowcase>
					<BrandVariants />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Emphasis">
				<CardWrapperShowcase>
					<BrandAdaptiveEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import InfotextAdaptiveEmphasis from '../examples/adaptive-emphasis.example.lite';
import InfotextDensity from '../examples/density.example.lite';
import InfotextSemantic from '../examples/semantic.example.lite';
import InfotextShowIcon from '../examples/show-icon.example.lite';
import InfotextSize from '../examples/size.example.lite';

export default function InfotextShowcase() {
	return (
		<ContainerWrapperShowcase title="DBInfotext">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<InfotextDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Semantic">
				<CardWrapperShowcase>
					<InfotextSemantic />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Size">
				<CardWrapperShowcase>
					<InfotextSize />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Show Icon">
				<CardWrapperShowcase>
					<InfotextShowIcon />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Emphasis">
				<CardWrapperShowcase>
					<InfotextAdaptiveEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

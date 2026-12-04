import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import ButtonAdaptiveEmphasis from '../examples/adaptive-emphasis.example.lite';
import ButtonAdaptiveHoverColor from '../examples/adaptive-hover-color.example.lite';
import ButtonAdaptiveMatrix from '../examples/adaptive-matrix.example.lite';
import ButtonDensity from '../examples/density.example.lite';
import ButtonDisabled from '../examples/disabled.example.lite';
import ButtonFormAttributes from '../examples/form-attributes.example.lite';
import ButtonInteraction from '../examples/interaction.example.lite';
import ButtonMultiLineText from '../examples/multi-line-text.example.lite';
import ButtonNoText from '../examples/no-text.example.lite';
import ButtonShowIconLeading from '../examples/show-icon-leading.example.lite';
import ButtonShowIconTrailing from '../examples/show-icon-trailing.example.lite';
import ButtonSize from '../examples/size.example.lite';
import ButtonVariant from '../examples/variant.example.lite';
import ButtonWidth from '../examples/width.example.lite';

export default function ButtonShowcase() {
	return (
		<ContainerWrapperShowcase title="DBButton">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<ButtonDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Variant">
				<CardWrapperShowcase>
					<ButtonVariant />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Disabled">
				<CardWrapperShowcase>
					<ButtonDisabled />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Size">
				<CardWrapperShowcase>
					<ButtonSize />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Show Icon Leading">
				<CardWrapperShowcase>
					<ButtonShowIconLeading />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Show Icon Trailing">
				<CardWrapperShowcase>
					<ButtonShowIconTrailing />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="No Text">
				<CardWrapperShowcase>
					<ButtonNoText />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Width">
				<CardWrapperShowcase>
					<ButtonWidth />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Multi-line Text With Line Breaks">
				<CardWrapperShowcase>
					<ButtonMultiLineText />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Interaction">
				<CardWrapperShowcase>
					<ButtonInteraction />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Form Attributes">
				<CardWrapperShowcase>
					<ButtonFormAttributes />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Matrix">
				<CardWrapperShowcase>
					<ButtonAdaptiveMatrix />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Matrix Vibrant Content">
				<CardWrapperShowcase>
					<ButtonAdaptiveMatrix vibrantContent={true} />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Hover Color">
				<CardWrapperShowcase>
					<ButtonAdaptiveHoverColor />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Emphasis">
				<CardWrapperShowcase>
					<ButtonAdaptiveEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

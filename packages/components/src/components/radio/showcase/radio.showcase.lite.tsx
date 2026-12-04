import CardWrapperShowcase from '../../../shared/showcase/card-wrapper.showcase.lite';
import ContainerWrapperShowcase from '../../../shared/showcase/container-wrapper.showcase.lite';
import LinkWrapperShowcase from '../../../shared/showcase/link-wrapper.showcase.lite';
import RadioAdaptiveEmphasis from '../examples/adaptive-emphasis.example.lite';
import RadioAdaptiveMatrix from '../examples/adaptive-matrix.example.lite';
import RadioChecked from '../examples/checked.example.lite';
import RadioDensity from '../examples/density.example.lite';
import RadioDisabled from '../examples/disabled.example.lite';
import RadioExamples from '../examples/examples.example.lite';
import RadioInteraction from '../examples/interaction.example.lite';
import RadioRequired from '../examples/required.example.lite';
import RadioShowLabel from '../examples/show-label.example.lite';
import RadioShowRequiredAsterisk from '../examples/show-required-asterisk.example.lite';
import RadioSize from '../examples/size.example.lite';
import RadioValidation from '../examples/validation.example.lite';

export default function RadioShowcase() {
	return (
		<ContainerWrapperShowcase title="DBRadio">
			<LinkWrapperShowcase exampleName="Density">
				<CardWrapperShowcase>
					<RadioDensity />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Disabled">
				<CardWrapperShowcase>
					<RadioDisabled />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Checked">
				<CardWrapperShowcase>
					<RadioChecked />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Validation">
				<CardWrapperShowcase>
					<RadioValidation />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Size">
				<CardWrapperShowcase>
					<RadioSize />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Required">
				<CardWrapperShowcase>
					<RadioRequired />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Show Label">
				<CardWrapperShowcase>
					<RadioShowLabel />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Show Required Asterisk">
				<CardWrapperShowcase>
					<RadioShowRequiredAsterisk />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Examples">
				<CardWrapperShowcase>
					<RadioExamples />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Interaction">
				<CardWrapperShowcase>
					<RadioInteraction />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Matrix">
				<CardWrapperShowcase>
					<RadioAdaptiveMatrix />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Matrix Vibrant Content">
				<CardWrapperShowcase>
					<RadioAdaptiveMatrix vibrantContent={true} />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
			<LinkWrapperShowcase exampleName="Adaptive Emphasis">
				<CardWrapperShowcase>
					<RadioAdaptiveEmphasis />
				</CardWrapperShowcase>
			</LinkWrapperShowcase>
		</ContainerWrapperShowcase>
	);
}

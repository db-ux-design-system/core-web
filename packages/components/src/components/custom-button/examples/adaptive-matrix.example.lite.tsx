import { For, useMetadata } from '@builder.io/mitosis';
import type { AdaptiveMatrixProps } from '../../../shared/examples';
import {
	MaterialList,
	SemanticColorList,
	type ColorType,
	type MaterialType
} from '../../../shared/model';
import DBCustomButton from '../custom-button.lite';
import { StorybookCustomButtonArgTypes } from './_custom-button.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Matrix',
	// Loop-rendered matrix: no single reference instance -> skip Storybook story.
	storybookSkip: true,
	storybookNames: ['(Default) Adaptive Matrix'],
	storybookArgTypes: StorybookCustomButtonArgTypes
});

/*
 * Matrix of every semantic color x material combination (rows = material,
 * columns = color). Only the semantic colors: every theme has to map them,
 * the base colors may be dropped by a theme. Only visible while adaptive coloring is active (hidden via
 * `.adaptive-matrix` in showcase-styles.css), so it documents the adaptive
 * system without polluting the legacy view/screenshots.
 *
 * custom-button is a styling wrapper: it styles the element inside it
 * (`button`, `a` or `label`), never plain text. So it renders two matrices:
 * one wrapping a `<button>`, and one wrapping a checkbox input to show how the
 * wrapper styles an interactive form control across every color x material
 * combination. The checked toggle shows its alt state, so the alt-state
 * material and color follow the row and column (the default would be
 * `inverted` in every row).
 */
export default function CustomButtonAdaptiveMatrix(props: AdaptiveMatrixProps) {
	return (
		<div class="adaptive-matrix-group">
			<table class="adaptive-matrix">
				<thead>
					<tr>
						<th scope="col"></th>
						<For each={SemanticColorList}>
							{(color: ColorType) => (
								<th key={`head-${color}`} scope="col">
									{color}
								</th>
							)}
						</For>
					</tr>
				</thead>
				<tbody>
					<For each={MaterialList}>
						{(material: MaterialType) => (
							<tr key={`row-${material}`}>
								<th scope="row">{material}</th>
								<For each={SemanticColorList}>
									{(color: ColorType) => (
										<td>
											<DBCustomButton
												color={color}
												material={material}
												vibrantContent={
													props.vibrantContent
												}>
												<button type="button">
													{color}
												</button>
											</DBCustomButton>
										</td>
									)}
								</For>
							</tr>
						)}
					</For>
				</tbody>
			</table>
			<table class="adaptive-matrix">
				<thead>
					<tr>
						<th scope="col"></th>
						<For each={SemanticColorList}>
							{(color: ColorType) => (
								<th key={`check-head-${color}`} scope="col">
									{color}
								</th>
							)}
						</For>
					</tr>
				</thead>
				<tbody>
					<For each={MaterialList}>
						{(material: MaterialType) => (
							<tr key={`check-row-${material}`}>
								<th scope="row">{material}</th>
								<For each={SemanticColorList}>
									{(color: ColorType) => (
										<td>
											<DBCustomButton
												color={color}
												material={material}
												altStateColor={color}
												altStateMaterial={material}
												vibrantContent={
													props.vibrantContent
												}>
												<label>
													<input
														type="checkbox"
														checked
													/>
													{color}
												</label>
											</DBCustomButton>
										</td>
									)}
								</For>
							</tr>
						)}
					</For>
				</tbody>
			</table>
		</div>
	);
}

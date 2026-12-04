import { For, useMetadata } from '@builder.io/mitosis';
import type { AdaptiveMatrixProps } from '../../../shared/examples';
import {
	MaterialList,
	SemanticColorList,
	type ColorType,
	type MaterialType
} from '../../../shared/model';
import DBRadio from '../radio.lite';
import { StorybookRadioArgTypes } from './_radio.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Matrix',
	// Loop-rendered matrix: no single reference instance -> skip Storybook story.
	storybookSkip: true,
	storybookNames: ['(Default) Adaptive Matrix'],
	storybookArgTypes: StorybookRadioArgTypes
});

/*
 * Matrix of every semantic color x material combination (rows = material,
 * columns = color). Only the semantic colors: every theme has to map them,
 * the base colors may be dropped by a theme. Shown checked so the alt-state coloring is visible; the
 * alt-state material and color follow the row and column (the default would
 * be the same checked material in every row). Only
 * visible while adaptive coloring is active (hidden via `.adaptive-matrix` in
 * showcase-styles.css), so it documents the adaptive system without polluting
 * the legacy view/screenshots.
 */
export default function RadioAdaptiveMatrix(props: AdaptiveMatrixProps) {
	return (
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
										<DBRadio
											color={color}
											material={material}
											altStateColor={color}
											altStateMaterial={material}
											vibrantContent={
												props.vibrantContent
											}
											checked
											name={
												'adaptive-matrix-' +
												props.vibrantContent +
												'-' +
												material
											}>
											{color}
										</DBRadio>
									</td>
								)}
							</For>
						</tr>
					)}
				</For>
			</tbody>
		</table>
	);
}

import { For, useMetadata } from '@builder.io/mitosis';
import type { AdaptiveMatrixProps } from '../../../shared/examples';
import {
	MaterialList,
	SemanticColorList,
	type ColorType,
	type MaterialType
} from '../../../shared/model';
import DBCustomSelect from '../custom-select.lite';
import { StorybookCustomSelectArgTypes } from './_custom-select.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Matrix',
	// Loop-rendered matrix: no single reference instance -> skip Storybook story.
	storybookSkip: true,
	storybookNames: ['(Default) Adaptive Matrix'],
	storybookArgTypes: StorybookCustomSelectArgTypes
});

/*
 * Matrix of every semantic color x material combination (rows = material,
 * columns = color). Only the semantic colors: every theme has to map them,
 * the base colors may be dropped by a theme. Only visible while adaptive coloring is active (hidden via
 * `.adaptive-matrix` in showcase-styles.css), so it documents the adaptive
 * system without polluting the legacy view/screenshots.
 */
export default function CustomSelectAdaptiveMatrix(props: AdaptiveMatrixProps) {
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
										<DBCustomSelect
											color={color}
											material={material}
											vibrantContent={
												props.vibrantContent
											}
											label={color}
											placeholder={color}
											listLabel={`${material}-${color}`}
											options={[
												{
													value: 'Option 1',
													id: `${material}-${color}-1`
												},
												{
													value: 'Option 2',
													id: `${material}-${color}-2`
												},
												{
													value: 'Option 3',
													id: `${material}-${color}-3`
												}
											]}
										/>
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

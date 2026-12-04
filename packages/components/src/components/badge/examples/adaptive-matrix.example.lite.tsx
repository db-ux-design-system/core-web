import { For, useMetadata } from '@builder.io/mitosis';
import type { AdaptiveMatrixProps } from '../../../shared/examples';
import {
	MaterialList,
	SemanticColorList,
	type ColorType,
	type MaterialType
} from '../../../shared/model';
import DBBadge from '../badge.lite';
import { StorybookBadgeArgTypes } from './_badge.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Matrix',
	// The matrix renders every color x material via loops, so there is no single
	// reference instance for Storybook to derive args from - skip story generation.
	storybookSkip: true,
	storybookNames: ['(Default) Adaptive Matrix'],
	storybookArgTypes: StorybookBadgeArgTypes
});

/*
 * Matrix of every semantic color x material combination (rows = material,
 * columns = color). Only the semantic colors: every theme has to map them,
 * the base colors may be dropped by a theme. Only visible while adaptive coloring is active (hidden via
 * `.adaptive-matrix` in showcase-styles.css), so it documents the adaptive
 * system without polluting the legacy view/screenshots.
 */
export default function BadgeAdaptiveMatrix(props: AdaptiveMatrixProps) {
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
										<DBBadge
											color={color}
											material={material}
											vibrantContent={
												props.vibrantContent
											}>
											{color}
										</DBBadge>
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

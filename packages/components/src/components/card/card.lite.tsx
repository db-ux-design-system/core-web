import {
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { ClickEvent, MaterialType } from '../../shared/model';
import {
	cls,
	getAltStateMaterial,
	getAutoBooleanAsString,
	getAutoValue
} from '../../utils';
import type { DBCardProps, DBCardState } from './model';

useMetadata({});

useDefaultProps<DBCardProps>({});

export default function DBCard(props: DBCardProps) {
	const _ref = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBCardState>({
		_getMaterial: (): MaterialType | undefined => {
			if (props.material) {
				return props.material;
			}

			if (props.elevationLevel === '2') {
				return 'filled-2';
			}

			if (props.elevationLevel === '3') {
				return 'filled-3';
			}

			return 'filled-1';
		},
		handleClick: (event: ClickEvent<HTMLElement>) => {
			if (props.onClick) {
				props.onClick(event);
			}
		}
	});

	// jscpd:ignore-end

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-card', props.className)}
			data-material={getAutoValue(state._getMaterial())}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-alt-state-material={getAltStateMaterial(
				props.altStateMaterial,
				state._getMaterial(),
				props.altStateColor,
				props.altStateVibrantContent
			)}
			data-alt-state-adaptive-color={getAutoValue(props.altStateColor)}
			data-alt-state-vibrant-content={getAutoBooleanAsString(
				props.altStateVibrantContent,
				'altStateVibrantContent'
			)}
			data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
			data-behavior={props.behavior}
			data-elevation-level={props.elevationLevel}
			data-spacing={props.spacing}
			onClick={(event: ClickEvent<HTMLElement>) =>
				state.handleClick(event)
			}>
			{props.children}
		</div>
	);
}

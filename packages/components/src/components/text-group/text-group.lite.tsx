import { useDefaultProps, useMetadata, useRef } from '@builder.io/mitosis';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBooleanAsString
} from '../../utils';
import { DBTextGroupProps } from './model';

useMetadata({});

useDefaultProps<DBTextGroupProps>({});

export default function DBTextGroup(props: DBTextGroupProps) {
	const _ref = useRef<HTMLDivElement | any>(null);

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-text-group', props.className)}
			data-alignment={props.alignment}
			data-text-spacing={getBooleanAsString(
				props.textSpacing,
				'textSpacing'
			)}>
			{props.children}
		</div>
	);
}

import { useDefaultProps, useMetadata, useRef } from '@builder.io/mitosis';
import { cls, getAutoBooleanAsString, getAutoValue } from '../../utils';
import { DBSectionProps } from './model';

useMetadata({});
useDefaultProps<DBSectionProps>({});

export default function DBSection(props: DBSectionProps) {
	const _ref = useRef<HTMLDivElement | any>(null);

	return (
		<section
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-section', props.className)}
			data-spacing={props.spacing || 'medium'}
			data-width={props.width}>
			{props.children}
		</section>
	);
}

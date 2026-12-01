import {
	Show,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef
} from '@builder.io/mitosis';
import { cls, getBooleanAsString } from '../../utils';
import { DBAccordionItemHeaderProps } from './model';

useMetadata({});

useDefaultProps<DBAccordionItemHeaderProps>({});

export default function DBAccordionItemHeader(
	props: DBAccordionItemHeaderProps
) {
	// This is used as forwardRef
	const _ref = useRef<HTMLSpanElement | any>(null);

	// A <span>, not a <div>: the header lives inside <summary>, which only allows phrasing content.
	return (
		<span
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-accordion-item-header', props.className)}
			data-chevron-position={props.chevronPosition}>
			<Slot name="startSlot" />
			<span
				class="db-accordion-item-header-content"
				data-icon={props.iconLeading}
				data-show-icon={getBooleanAsString(
					props.showIconLeading,
					'showIconLeading'
				)}
				data-icon-trailing={props.iconTrailing}
				data-show-icon-trailing={getBooleanAsString(
					props.showIconTrailing,
					'showIconTrailing'
				)}>
				<Show when={props.text} else={props.children}>
					{props.text}
				</Show>
			</span>
			<Slot name="endSlot" />
		</span>
	);
}

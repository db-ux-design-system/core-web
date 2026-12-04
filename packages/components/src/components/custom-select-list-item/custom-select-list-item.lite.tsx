import {
	onUpdate,
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore,
	useTarget
} from '@builder.io/mitosis';
import { ChangeEvent } from '../../shared/model';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString
} from '../../utils';
import {
	handleFrameworkEventAngular,
	handleFrameworkEventVue
} from '../../utils/form-components';
import {
	DBCustomSelectListItemProps,
	DBCustomSelectListItemState
} from './model';

useMetadata({
	angular: {
		nativeAttributes: ['disabled', 'checked', 'value', 'name'],
		signals: {
			writeable: ['disabled', 'checked']
		}
	}
});

useDefaultProps<DBCustomSelectListItemProps>({});

export default function DBCustomSelectListItem(
	props: DBCustomSelectListItemProps
) {
	// This is used as forwardRef
	const _ref = useRef<HTMLLIElement | any>(null);
	// jscpd:ignore-start
	const state: DBCustomSelectListItemState =
		useStore<DBCustomSelectListItemState>({
			hasDivider: false,
			handleChange: (event: ChangeEvent<HTMLInputElement>) => {
				event.stopPropagation();
				if (props.onChange) {
					props.onChange(event);
				}

				useTarget({
					angular: () =>
						handleFrameworkEventAngular(state, event, 'checked'),
					vue: () =>
						handleFrameworkEventVue(() => {}, event, 'checked')
				});
			},
			getIconTrailing: () => {
				if (props.isGroupTitle || props.type === 'checkbox') {
					return;
				}

				return getBoolean(props.checked, 'checked')
					? 'check'
					: 'x_placeholder';
			},
			_getVibrantContent: () => {
				if (props.vibrantContent !== undefined) {
					return getAutoBooleanAsString(
						props.vibrantContent,
						'vibrantContent'
					);
				}

				// A group title uses the tinted text color.
				return props.isGroupTitle ? 'true' : undefined;
			}
		});

	// jscpd:ignore-end

	onUpdate(() => {
		state.hasDivider = Boolean(props.isGroupTitle || props.showDivider);
	}, [props.isGroupTitle, props.showDivider]);

	return (
		<li
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={state._getVibrantContent()}
			data-emphasis={getAutoValue(props.emphasis)}
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-custom-select-list-item', props.className, {
				'db-checkbox': props.type === 'checkbox' && !props.isGroupTitle,
				'db-radio': props.type !== 'checkbox' && !props.isGroupTitle
			})}
			data-divider={getBooleanAsString(state.hasDivider, 'hasDivider')}>
			<Show
				when={!props.isGroupTitle}
				else={
					<span class="db-custom-select-list-item-group-title">
						{props.groupTitle}
					</span>
				}>
				<label
					data-icon={
						props.type !== 'checkbox' && props.icon
							? props.icon
							: undefined
					}
					data-show-icon={getBooleanAsString(
						props.showIcon,
						'showIcon'
					)}
					data-material="filled-1"
					data-alt-state-material={getAutoValue(
						props.type === 'checkbox' ? 'inverted' : 'filled-1'
					)}
					data-icon-trailing={state.getIconTrailing()}>
					<input
						class="db-custom-select-list-item-checkbox"
						type={props.type}
						name={props.name}
						form={props.name}
						checked={getBoolean(props.checked, 'checked')}
						disabled={getBoolean(props.disabled, 'disabled')}
						value={props.value}
						data-disable-focus="true"
						onChange={(event: ChangeEvent<HTMLInputElement>) =>
							state.handleChange(event)
						}
					/>
					<span class="db-custom-select-list-item-label">
						<Show when={props.label}>{props.label}</Show>
						{props.children}
					</span>
				</label>
			</Show>
		</li>
	);
}

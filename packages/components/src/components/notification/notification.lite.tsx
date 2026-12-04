import {
	Show,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { DEFAULT_CLOSE_BUTTON } from '../../shared/constants';
import { ClickEvent, ColorType, MaterialType } from '../../shared/model';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
	getNotificationRole,
	stringPropVisible
} from '../../utils';
import DBButton from '../button/button.lite';
import { DBNotificationProps, DBNotificationState } from './model';

useMetadata({});

useDefaultProps<DBNotificationProps>({});

export default function DBNotification(props: DBNotificationProps) {
	const _ref = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBNotificationState>({
		_getMaterial: (): MaterialType | undefined => {
			return props.material ?? 'filled-2';
		},
		_getColor: (): ColorType | undefined => {
			if (props.color) {
				return props.color;
			}

			if (props.semantic === 'informational') {
				return 'informational';
			}

			if (props.semantic === 'critical') {
				return 'critical';
			}

			if (props.semantic === 'warning') {
				return 'warning';
			}

			if (props.semantic === 'successful') {
				return 'successful';
			}

			return undefined;
		},
		handleClose: (event?: ClickEvent<HTMLButtonElement> | void) => {
			if (!event) return;

			event.stopPropagation();
			if (props.onClose) {
				props.onClose(event);
			}
		}
	});
	// jscpd:ignore-end

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-notification', props.className)}
			data-material={getAutoValue(state._getMaterial())}
			data-adaptive-color={getAutoValue(state._getColor())}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			role={getNotificationRole({
				semantic: props.semantic,
				role: props.role,
				ariaLive: props.ariaLive
			})}
			aria-live={props.ariaLive}
			data-semantic={props.semantic}
			data-variant={props.variant}
			// Only set "data-icon" when the icon should be shown. We treat an
			// undefined "showIcon" as "show" (backwards compatible default).
			// Omit "data-icon" only when "showIcon" is explicitly false.
			data-icon={
				getBoolean(props.showIcon) !== false ? props.icon : undefined
			}
			data-show-icon={getBooleanAsString(props.showIcon, 'showIcon')}
			data-link-variant={props.linkVariant}>
			<Slot name="image" />
			<Show when={stringPropVisible(props.headline, props.showHeadline)}>
				<header data-area="head">{props.headline}</header>
			</Show>
			<div data-area="content">
				<Show when={props.text}>{props.text}</Show>
				{props.children}
			</div>
			<Show
				when={stringPropVisible(props.timestamp, props.showTimestamp)}>
				<time data-area="timestamp" dateTime={props.timestampDatetime}>
					{props.timestamp}
				</time>
			</Show>

			<Slot name="link" />

			<Show when={getBoolean(props.closeable, 'closeable')}>
				<DBButton
					id={props.closeButtonId}
					icon="cross"
					variant="ghost"
					size="small"
					noText
					onClick={(event: ClickEvent<HTMLButtonElement>) =>
						state.handleClose(event)
					}>
					{props.closeButtonText ?? DEFAULT_CLOSE_BUTTON}
				</DBButton>
			</Show>
		</div>
	);
}

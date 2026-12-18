import { useMetadata, useState } from '@builder.io/mitosis';
import DBButton from '../../button/button.lite';
import DBDrawerHeader from '../../drawer-header/drawer-header.lite';
import DBDrawer from '../drawer.lite';
import { StorybookDrawerArgTypes } from './_drawer.arg.types';

useMetadata({
	storybookTitle: 'Interaction',
	storybookNames: ['Interaction'],
	storybookArgTypes: StorybookDrawerArgTypes,
	storybookOverwriteArgs: {
		open: false
	}
});

/**
 Fixture for the cross-framework interaction e2e tests
 (see showcases/e2e/drawer/drawer-interaction.spec.ts).
 A drawer whose open state is controlled by external buttons, so opening and
 closing (via the header close button, which fires onClose) is observable.

 It also sets the deprecated `rounded` property so the e2e spec can assert the
 `data-rounded` styling still applies. `rounded` has no public showcase example
 (it is deprecated and should not be advertised to consumers), so this fixture
 is the only place that keeps it under regression coverage.

 The `variant="inside"` and `position="absolute"` drawers cover the keyboard
 focus check (#3412): both open via show(), so the content they cover is made
 inert while they are open.
 */
export default function DrawerInteraction() {
	const [open, setOpen] = useState<boolean>(false);
	const [insideOpen, setInsideOpen] = useState<boolean>(false);
	const [absoluteOpen, setAbsoluteOpen] = useState<boolean>(false);

	return (
		<div>
			{/* Excluded from story generation: it has no nested DBDrawer, so
			 * the Storybook plugin's component lookup for this story would
			 * fail on it. It still renders in the showcase/e2e output. */}
			<DBButton
				data-sb-ignore="true"
				data-testid="open-button"
				onClick={() => setOpen(true)}>
				Open
			</DBButton>
			<DBDrawer
				open={open}
				rounded
				onClose={() => setOpen(false)}
				header={
					<DBDrawerHeader closeButtonText="Close">
						Title
					</DBDrawerHeader>
				}>
				<span data-testid="drawer-content">Test</span>
			</DBDrawer>
			{/* e2e-only drawers (#3412), excluded from story generation so the
			 * single "Interaction" story keeps mapping to the drawer above. */}
			<div data-sb-ignore="true">
				<DBButton
					data-testid="open-inside-button"
					onClick={() => setInsideOpen(true)}>
					Open inside
				</DBButton>
				<DBDrawer
					variant="inside"
					open={insideOpen}
					onClose={() => setInsideOpen(false)}
					header={
						<DBDrawerHeader closeButtonText="Close inside">
							Inside
						</DBDrawerHeader>
					}>
					<span data-testid="inside-drawer-content">Inside</span>
				</DBDrawer>
				<DBButton
					data-testid="open-absolute-button"
					onClick={() => setAbsoluteOpen(true)}>
					Open absolute
				</DBButton>
				<div data-testid="absolute-container">
					<DBButton data-testid="absolute-covered-button">
						Covered by absolute drawer
					</DBButton>
					<DBDrawer
						position="absolute"
						open={absoluteOpen}
						onClose={() => setAbsoluteOpen(false)}
						header={
							<DBDrawerHeader closeButtonText="Close absolute">
								Absolute
							</DBDrawerHeader>
						}>
						<span data-testid="absolute-drawer-content">
							Absolute
						</span>
					</DBDrawer>
				</div>
			</div>
		</div>
	);
}

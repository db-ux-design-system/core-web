import { Fragment, onMount, Show, Slot, useState } from '@builder.io/mitosis';
import DBDivider from '../../components/divider/divider.lite';
import DBLink from '../../components/link/link.lite';
import { delay } from '../../utils';

interface Props {
	exampleName?: string;
	children?: any;
}

export default function LinkWrapperShowcase(props: Props) {
	function getPage(): string | undefined {
		return props.exampleName?.replaceAll(' ', '+').toLowerCase();
	}

	function getHref(): string {
		if (typeof window !== 'undefined') {
			const hash = window.location.hash;
			const basePath = hash.includes('?') ? hash.split('?')[0] : hash;
			const queryString = hash.includes('?') ? hash.split('?')[1] : '';
			/*
			 * Keep the current settings (coloring, density, color, ...), so the
			 * example opens in the same mode - an adaptive-only example would
			 * be hidden otherwise.
			 */
			const params = new URLSearchParams(
				queryString || window.location.search
			);
			params.set('page', getPage() ?? '');
			return `${basePath}?${params.toString()}`;
		}

		return '';
	}

	const [pageParam, setPageParam] = useState<string | null>(null);
	const [href, setHref] = useState<string>('');

	/*
	 * The showcases write their settings (coloring, density, ...) into the URL
	 * after this example rendered and without re-rendering it, so a href
	 * computed while rendering would be stale. Refresh it right before the link
	 * is used (pointer over the example, or a key press inside it) and also
	 * write it to the anchor directly, as some frameworks re-render too late
	 * for the following click.
	 */
	function updateHref(event?: any) {
		const nextHref = getHref();
		setHref(nextHref);
		if (pageParam === null) {
			const link = event?.currentTarget?.querySelector?.('a.db-link');
			if (link) {
				link.setAttribute('href', nextHref);
			}
		}
	}

	onMount(() => {
		if (typeof window !== 'undefined') {
			void delay(() => {
				const hash = window.location.hash;
				const queryString = hash.includes('?')
					? hash.split('?')[1]
					: '';
				const params = new URLSearchParams(
					window.location.search || queryString
				);

				const rawPage = params.get('page');

				const normalizedPage = rawPage
					? rawPage.replaceAll(' ', '+').toLowerCase()
					: null;

				setPageParam(normalizedPage);
				setHref(getHref());
			}, 1);
		}
	});

	return (
		<Fragment>
			<Show when={pageParam === null || pageParam === getPage()}>
				<div
					data-example={getPage()}
					onMouseOver={(event) => updateHref(event)}
					onKeyDown={(event) => updateHref(event)}>
					<Show when={pageParam === null}>
						<DBDivider></DBDivider>
						<DBLink
							content="external"
							class="link-headline"
							target="_blank"
							href={href}>
							{props.exampleName}
						</DBLink>
					</Show>
					<Slot />
				</div>
			</Show>
		</Fragment>
	);
}

import { createContext, onMount } from 'svelte';
import { MediaQuery } from 'svelte/reactivity';

export type Viewport = 'mobile' | 'tablet' | 'desktop';

export class ViewportController {
	#atLeastTablet = new MediaQuery('(min-width: 48rem)');
	#atLeastDesktop = new MediaQuery('(min-width: 64rem)');
	#ready = $state(false);

	current: Viewport | null = $derived.by(() => {
		if (!this.#ready) return null;
		if (this.#atLeastDesktop.current) return 'desktop';
		return this.#atLeastTablet.current ? 'tablet' : 'mobile';
	});

	isMobile = $derived(this.current === 'mobile');
	isTablet = $derived(this.current === 'tablet');
	isDesktop = $derived(this.current === 'desktop');

	constructor() {
		onMount(() => {
			this.#ready = true;
		});
	}
}

export const [getViewportController, setViewportController] = createContext<ViewportController>();

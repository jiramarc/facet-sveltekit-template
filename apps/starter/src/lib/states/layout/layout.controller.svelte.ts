import { createContext, type Component } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import DefaultLeftSidebar from '#lib/components/app/share/layout/DefaultLeftSidebar.svelte';
import DefaultRightSidebar from '#lib/components/app/share/layout/DefaultRightSidebar.svelte';
import type { SidebarState } from './layout.types';

type SidebarOptions = Partial<Pick<SidebarState, 'open' | 'showToggle'>>;

const defaultLeftSidebar: SidebarState = {
	open: true,
	showToggle: true,
	component: DefaultLeftSidebar
};

const defaultRightSidebar: SidebarState = {
	open: false,
	showToggle: true,
	component: DefaultRightSidebar
};

export class LayoutController {
	#defaultLeftSidebar = $state({ ...defaultLeftSidebar });
	#defaultRightSidebar = $state({ ...defaultRightSidebar });
	#leftSidebarRegistrations = new SvelteMap<symbol, SidebarState>();
	#rightSidebarRegistrations = new SvelteMap<symbol, SidebarState>();

	leftSidebar = $derived(
		Array.from(this.#leftSidebarRegistrations.values()).at(-1) ?? this.#defaultLeftSidebar
	);
	rightSidebar = $derived(
		Array.from(this.#rightSidebarRegistrations.values()).at(-1) ?? this.#defaultRightSidebar
	);
	tabletSidebarOpen = $state(false);

	setLeftSidebar(component: Component, options: SidebarOptions = {}) {
		return this.#registerSidebar(this.#leftSidebarRegistrations, {
			...defaultLeftSidebar,
			...options,
			component
		});
	}

	setRightSidebar(component: Component, options: SidebarOptions = {}) {
		return this.#registerSidebar(this.#rightSidebarRegistrations, {
			...defaultRightSidebar,
			...options,
			component
		});
	}

	#registerSidebar(registrations: SvelteMap<symbol, SidebarState>, initialState: SidebarState) {
		const registration = Symbol();
		const sidebar = $state({ ...initialState });
		registrations.set(registration, sidebar);

		return () => {
			registrations.delete(registration);
		};
	}

	openLeftSidebar() {
		if (this.leftSidebar.showToggle) this.leftSidebar.open = true;
	}

	toggleLeftSidebar() {
		if (this.leftSidebar.showToggle) this.leftSidebar.open = !this.leftSidebar.open;
	}

	toggleRightSidebar() {
		if (this.rightSidebar.showToggle) this.rightSidebar.open = !this.rightSidebar.open;
	}
}

export const [getLayoutController, setLayoutController] = createContext<LayoutController>();

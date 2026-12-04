import { createContext, type Component } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import DefaultLeftSidebar from '#lib/components/app/share/layout/DefaultLeftSidebar.svelte';
import DefaultRightSidebar from '#lib/components/app/share/layout/DefaultRightSidebar.svelte';
import type { SidebarState } from './layout.types';

export class LayoutController {
	leftSidebar = $state<SidebarState>({
		open: true,
		component: DefaultLeftSidebar
	});
	rightSidebar = $state<SidebarState>({
		open: true,
		component: DefaultRightSidebar
	});
	tabletSidebarOpen = $state(false);
	#leftSidebarRegistrations = new SvelteMap<symbol, Component>();
	#rightSidebarRegistrations = new SvelteMap<symbol, Component>();

	setLeftSidebar(component: Component) {
		return this.#registerSidebar(
			this.leftSidebar,
			this.#leftSidebarRegistrations,
			component,
			DefaultLeftSidebar
		);
	}

	setRightSidebar(component: Component) {
		return this.#registerSidebar(
			this.rightSidebar,
			this.#rightSidebarRegistrations,
			component,
			DefaultRightSidebar
		);
	}

	#registerSidebar(
		sidebar: SidebarState,
		registrations: SvelteMap<symbol, Component>,
		component: Component,
		defaultSidebar: Component
	) {
		const registration = Symbol();
		registrations.set(registration, component);
		sidebar.component = component;

		return () => {
			registrations.delete(registration);
			sidebar.component = Array.from(registrations.values()).at(-1) ?? defaultSidebar;
		};
	}

	toggleLeftSidebar() {
		this.leftSidebar.open = !this.leftSidebar.open;
	}

	toggleRightSidebar() {
		this.rightSidebar.open = !this.rightSidebar.open;
	}
}

export const [getLayoutController, setLayoutController] = createContext<LayoutController>();

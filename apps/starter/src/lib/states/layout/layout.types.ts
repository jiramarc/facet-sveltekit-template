import type { Component } from 'svelte';

export interface SidebarState {
	open: boolean;
	component: Component;
}

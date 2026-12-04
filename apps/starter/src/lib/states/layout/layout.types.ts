import type { Component } from 'svelte';

export interface SidebarState {
	open: boolean;
	showToggle: boolean;
	component: Component;
}

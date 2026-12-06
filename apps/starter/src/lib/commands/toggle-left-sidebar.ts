import { PanelLeftIcon } from '@lucide/svelte';
import type { LayoutController } from '#lib/states/layout/layout.controller.svelte.js';
import type { AppCommand } from './types.js';

export const toggleLeftSidebarShortcut = {
	key: ',',
	code: 'Comma',
	shift: true
} as const;

export function toggleLeftSidebarCommand(
	layout: LayoutController,
	isDesktop: () => boolean
): AppCommand {
	return {
		id: 'toggle-left-sidebar',
		label: 'Toggle left sidebar',
		icon: PanelLeftIcon,
		group: 'App actions',
		shortcut: toggleLeftSidebarShortcut,
		isAvailable: () => isDesktop() && layout.leftSidebar.showToggle,
		run: () => layout.toggleLeftSidebar()
	};
}

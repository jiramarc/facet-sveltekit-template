import { PanelRightIcon } from '@lucide/svelte';
import type { LayoutController } from '#lib/states/layout/layout.controller.svelte.js';
import type { AppCommand } from './types.js';

export const toggleRightSidebarShortcut = {
	key: '.',
	code: 'Period',
	shift: true
} as const;

export function toggleRightSidebarCommand(
	layout: LayoutController,
	isDesktop: () => boolean
): AppCommand {
	return {
		id: 'toggle-right-sidebar',
		label: 'Toggle right sidebar',
		icon: PanelRightIcon,
		group: 'App actions',
		shortcut: toggleRightSidebarShortcut,
		isAvailable: () => isDesktop() && layout.rightSidebar.showToggle,
		run: () => layout.toggleRightSidebar()
	};
}

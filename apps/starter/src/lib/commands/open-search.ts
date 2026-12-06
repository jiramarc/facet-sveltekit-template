import { SearchIcon } from '@lucide/svelte';
import type { CommandController } from './command.controller.svelte.js';
import type { AppCommand } from './types.js';

export const openSearchShortcut = { key: 'k' } as const;

export function openSearchCommand(controller: CommandController): AppCommand {
	return {
		id: 'open-search',
		label: 'Search app',
		icon: SearchIcon,
		shortcut: openSearchShortcut,
		run: () => {
			controller.searchOpen = true;
		}
	};
}

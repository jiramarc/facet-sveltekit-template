import type { LucideIcon } from '@lucide/svelte';

export type CommandGroup = 'Navigation' | 'Appearance' | 'App actions';

export type AppCommand = {
	id: string;
	label: string;
	icon: LucideIcon;
	group?: CommandGroup;
	keywords?: readonly string[];
	shortcut?: { key: string; code?: string; shift?: boolean };
	checked?: () => boolean;
	isAvailable?: () => boolean;
	run: () => void | Promise<void>;
};

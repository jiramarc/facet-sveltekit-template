import { MoonIcon, SunIcon, TabletSmartphoneIcon } from '@lucide/svelte';

export const modeOptions = [
	{ value: 'light', label: 'Light', icon: SunIcon },
	{ value: 'dark', label: 'Dark', icon: MoonIcon },
	{ value: 'system', label: 'System', icon: TabletSmartphoneIcon }
] as const;

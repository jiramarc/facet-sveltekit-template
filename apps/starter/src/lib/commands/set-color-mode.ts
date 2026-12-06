import { setMode, userPrefersMode } from 'mode-watcher';
import { appConfig } from '#lib/app.config.js';
import { modeOptions } from '#lib/components/app/share/mode-switcher/constants.js';
import type { AppCommand } from './types.js';

export const colorModeCommands = modeOptions.map((option): AppCommand => ({
	id: 'set-mode-' + option.value,
	label: option.label,
	icon: option.icon,
	group: 'Appearance',
	keywords: ['color mode', 'theme'],
	checked: () => (userPrefersMode.current ?? appConfig.theme.defaultMode) === option.value,
	run: () => setMode(option.value)
}));

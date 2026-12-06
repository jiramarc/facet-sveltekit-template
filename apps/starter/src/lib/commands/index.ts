import {
	allNavigation,
	settingsGeneralNavigation
} from '#lib/components/app/share/layout/navigation.js';
import type { LayoutController } from '#lib/states/layout/layout.controller.svelte.js';
import type { CommandController } from './command.controller.svelte.js';
import { navigationCommand } from './navigate.js';
import { openSearchCommand } from './open-search.js';
import { openSettingsCommand } from './open-settings.js';
import { colorModeCommands } from './set-color-mode.js';
import { toggleLeftSidebarCommand } from './toggle-left-sidebar.js';
import { toggleRightSidebarCommand } from './toggle-right-sidebar.js';

export function registerAppCommands(
	controller: CommandController,
	layout: LayoutController,
	isDesktop: () => boolean
) {
	const routes = allNavigation.map((item) =>
		item.id === settingsGeneralNavigation.id ? openSettingsCommand : navigationCommand(item)
	);

	for (const command of [
		openSearchCommand(controller),
		...routes,
		...colorModeCommands,
		toggleLeftSidebarCommand(layout, isDesktop),
		toggleRightSidebarCommand(layout, isDesktop)
	]) {
		controller.register(command);
	}
}

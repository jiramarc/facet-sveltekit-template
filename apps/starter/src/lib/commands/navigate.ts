import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import {
	toNavigationPath,
	type NavigationItem
} from '#lib/components/app/share/layout/navigation.js';
import type { AppCommand } from './types.js';

export function navigationCommand(item: NavigationItem): AppCommand {
	return {
		id: 'open-' + item.id,
		label: item.label,
		icon: item.icon,
		group: 'Navigation',
		keywords: [item.route, 'open ' + item.label],
		run: () => goto(resolve(toNavigationPath(item.route)))
	};
}

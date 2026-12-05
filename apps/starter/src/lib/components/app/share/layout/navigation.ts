import type { Path } from '$app/types';
import {
	HouseIcon,
	SettingsIcon,
	SunMoonIcon,
	UserRoundIcon,
	type LucideIcon
} from '@lucide/svelte';

export interface NavigationItem {
	id: string;
	route: `/${Path}`;
	label: string;
	icon: LucideIcon;
}

export const homeNavigation: NavigationItem = {
	id: 'home',
	route: '/',
	label: 'Home',
	icon: HouseIcon
} as const;

export const settingsGeneralNavigation: NavigationItem = {
	id: 'settings',
	route: '/settings',
	label: 'Settings',
	icon: SettingsIcon
} as const;

export const settingsAppearanceNavigation: NavigationItem = {
	id: 'appearance',
	route: '/settings/appearance',
	label: 'Appearance',
	icon: SunMoonIcon
} as const;

export const settingsProfileNavigation: NavigationItem = {
	id: 'profile',
	route: '/settings/profile',
	label: 'Profile',
	icon: UserRoundIcon
};

export const primaryNavigation = [homeNavigation] as const;
export const allNavigation = [
	...primaryNavigation,
	settingsGeneralNavigation,
	settingsProfileNavigation,
	settingsAppearanceNavigation
] as const;
export const settingsGroupNavigation = {
	account: {
		profile: settingsProfileNavigation
	},
	app: {
		general: settingsGeneralNavigation,
		appearance: settingsAppearanceNavigation
		// notification:
	}
};

export function toNavigationPath(route: NavigationItem['route']): Path {
	// SvelteKit expects a pathname without the leading slash for grouped routes.
	return route.slice(1) as Path;
}

function normalizePathname(pathname: string) {
	return pathname.replace(/\/+$/, '') || '/';
}

export function isBranchActive(pathname: string, targetPathname: string) {
	const current = normalizePathname(pathname);
	const target = normalizePathname(targetPathname);
	return current === target || (target !== '/' && current.startsWith(target + '/'));
}

export function getNavigationCurrent(
	url: Pick<URL, 'href' | 'pathname'>,
	href: string,
	includeDescendants = false
) {
	const target = new URL(href, url.href).pathname;
	if (normalizePathname(url.pathname) === normalizePathname(target)) return 'page';
	if (includeDescendants && isBranchActive(url.pathname, target)) return 'location';
}

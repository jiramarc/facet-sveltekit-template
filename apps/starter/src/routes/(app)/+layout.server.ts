import { loadAccount } from '#lib/server/account.js';
import { requirePageSession } from '#lib/server/access.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async (event) => {
	const session = requirePageSession(event);
	return { account: await loadAccount(session.accessToken) };
};

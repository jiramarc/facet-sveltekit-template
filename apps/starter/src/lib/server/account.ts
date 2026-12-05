import type { AccountSummary } from '#lib/account/types.js';
import { facetClient } from './facet.js';

export async function loadAccount(accessToken: string): Promise<AccountSummary | null> {
	try {
		const { account, active_role } = await facetClient(accessToken, (input, init) =>
			fetch(input, {
				...init,
				cache: 'no-store',
				redirect: 'error',
				signal: AbortSignal.timeout(5_000)
			})
		).whoami();

		const email = account.email.trim();
		const role = active_role?.split('.').at(-1)?.replace(/[-_]+/g, ' ').trim();
		return {
			displayName: account.display_name.trim() || email || 'Facet account',
			email,
			role: role?.replace(/\b\p{L}/gu, (letter) => letter.toUpperCase()) || null
		};
	} catch {
		// A missing account summary should leave navigation and sign-out available.
		return null;
	}
}

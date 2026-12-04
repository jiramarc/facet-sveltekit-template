import { redirect } from '@sveltejs/kit';
import type { SignInState } from '#lib/components/app/auth/sign-in/cards/types.js';
import { safeReturnPath } from '#lib/server/access.ts';
import { getAppOrigin, getFacetCallbackUrl, getFacetConfig } from '#lib/server/config.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }): { state: SignInState } => {
	const returnTo = safeReturnPath(url.searchParams.get('returnTo'));
	if (locals.session) redirect(303, returnTo);

	const appOrigin = getAppOrigin();
	if (appOrigin && appOrigin !== url.origin) {
		return {
			state: {
				kind: 'wrong-origin',
				preferredOrigin: appOrigin
			}
		};
	}

	const callback = getFacetCallbackUrl(appOrigin ?? url.origin);
	const setup = {
		appOrigin: callback.origin,
		redirectPath: callback.pathname,
		redirectUri: callback.href
	};
	if (!getFacetConfig())
		return {
			state: {
				kind: 'setup',
				setup
			}
		};

	const kind = url.searchParams.get('error') === 'oauth' ? 'retry' : 'ready';
	return {
		state: {
			kind,
			setup,
			returnTo
		}
	};
};

import { redirect } from '@sveltejs/kit';
import { safeReturnPath } from '#lib/server/access.ts';
import { getAppOrigin, getFacetCallbackUrl, getFacetConfig } from '#lib/server/config.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }) => {
	const returnTo = safeReturnPath(url.searchParams.get('returnTo'));
	if (locals.session) redirect(303, returnTo);

	const config = getFacetConfig();
	const appOrigin = config?.appOrigin ?? getAppOrigin();
	const callback = getFacetCallbackUrl(appOrigin ?? url.origin);

	return {
		configured: config?.appOrigin === url.origin,
		preferredOrigin: appOrigin !== url.origin ? appOrigin : null,
		setup: {
			appOrigin: callback.origin,
			redirectPath: callback.pathname,
			redirectUri: callback.href
		},
		returnTo,
		failed: url.searchParams.get('error') === 'oauth'
	};
};

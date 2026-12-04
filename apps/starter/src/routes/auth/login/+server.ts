import { error, redirect } from '@sveltejs/kit';
import { safeReturnPath } from '#lib/server/access.ts';
import { getFacetConfig } from '#lib/server/config.ts';
import { authorizeUrl } from '#lib/server/oauth.ts';
import { startAttempt } from '#lib/server/session.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ cookies, url }) => {
	const config = getFacetConfig();
	if (!config) error(503, 'Configure Facet to enable sign-in.');
	if (url.origin !== config.appOrigin) error(400, 'Open the app at its configured origin.');

	const returnTo = safeReturnPath(url.searchParams.get('returnTo'));
	const { state, verifier } = startAttempt(cookies, url, returnTo);
	redirect(303, authorizeUrl(config, state, verifier), { external: [config.facetOrigin] });
};

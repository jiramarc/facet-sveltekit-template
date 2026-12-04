import { error, redirect } from '@sveltejs/kit';
import { signInPath } from '#lib/server/access.ts';
import { getFacetConfig } from '#lib/server/config.ts';
import { exchangeCode } from '#lib/server/oauth.ts';
import { startSession, takeAttempt } from '#lib/server/session.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies, url }) => {
	const config = getFacetConfig();
	if (!config) error(503, 'Configure Facet to enable sign-in.');
	if (url.origin !== config.appOrigin) error(400, 'Open the app at its configured origin.');

	const attempt = takeAttempt(cookies, url, url.searchParams.get('state'));
	const code = url.searchParams.get('code');
	if (!attempt || !code || url.searchParams.has('error')) {
		redirect(303, signInPath(attempt?.returnTo ?? '/', 'oauth'));
	}

	try {
		const token = await exchangeCode(config, code, attempt.verifier);
		startSession(cookies, url, token.accessToken, token.expiresIn);
	} catch {
		redirect(303, signInPath(attempt.returnTo, 'oauth'));
	}
	redirect(303, attempt.returnTo);
};

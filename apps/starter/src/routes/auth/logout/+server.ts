import { error, redirect } from '@sveltejs/kit';
import { endSession } from '#lib/server/session.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = ({ cookies, request, url }) => {
	if (request.headers.get('origin') !== url.origin) error(403, 'Use the app to sign out.');
	endSession(cookies, url);
	redirect(303, '/sign-in');
};

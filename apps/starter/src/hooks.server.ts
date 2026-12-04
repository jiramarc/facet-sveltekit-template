import type { Handle } from '@sveltejs/kit/hooks';
import { readSession } from '#lib/server/session.ts';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.session = readSession(event.cookies, event.url);

	const response = await resolve(event);
	const route = event.route.id;
	if (
		route?.startsWith('/(app)') ||
		route?.startsWith('/(auth)/') ||
		route?.startsWith('/auth/') ||
		route?.startsWith('/api/')
	) {
		const privateResponse = new Response(response.body, response);
		privateResponse.headers.set('cache-control', 'no-store');
		return privateResponse;
	}
	return response;
};

import type { RequestEvent } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import { ApiProblem } from './api-errors';

const base = 'https://app.invalid';

export function safeReturnPath(value: string | null) {
	// URL parsing can strip control characters before comparing origins.
	// eslint-disable-next-line no-control-regex
	if (!value?.startsWith('/') || value.startsWith('//') || /[\\\u0000-\u001f\u007f]/.test(value)) {
		return '/';
	}

	const url = new URL(value, base);
	const [firstSegment] = url.pathname.slice(1).split('/');
	if (
		url.origin !== base ||
		url.pathname.startsWith('//') ||
		['auth', 'api', 'sign-in'].includes(firstSegment)
	)
		return '/';
	return url.pathname + url.search;
}

export function signInPath(returnTo: string, reason?: string) {
	const params = new URLSearchParams({ returnTo });
	if (reason) params.set('error', reason);
	return '/sign-in?' + params.toString();
}

export function requirePageSession({ locals, url }: Pick<RequestEvent, 'locals' | 'url'>) {
	if (!locals.session) redirect(303, signInPath(safeReturnPath(url.pathname + url.search)));
	return locals.session;
}

export function requireApiSession({ locals }: Pick<RequestEvent, 'locals'>) {
	if (!locals.session || locals.session.expiresAt <= Date.now()) {
		throw new ApiProblem(401, 'unauthenticated', 'Sign in with Facet to continue.');
	}
	return locals.session;
}

import { APP_ORIGIN, FACET_CLIENT_ID, FACET_URL } from '$app/env/private';

function origin(value: string) {
	try {
		const url = new URL(value.trim());
		const loopback =
			url.hostname === 'localhost' ||
			url.hostname.endsWith('.localhost') ||
			url.hostname === '127.0.0.1' ||
			url.hostname === '[::1]';

		if (
			(url.protocol === 'https:' || (url.protocol === 'http:' && loopback)) &&
			!url.username &&
			!url.password &&
			url.href === url.origin + '/'
		) {
			return url.origin;
		}
	} catch {
		return null;
	}
	return null;
}

export function getAppOrigin() {
	return origin(APP_ORIGIN);
}

export function getFacetCallbackUrl(appOrigin: string) {
	return new URL('/auth/callback', appOrigin);
}

export function getFacetConfig() {
	const appOrigin = getAppOrigin();
	const facetOrigin = origin(FACET_URL);
	const clientId = FACET_CLIENT_ID.trim();

	if (!appOrigin || !facetOrigin || !clientId) return null;

	return {
		appOrigin,
		facetOrigin,
		clientId,
		callbackUrl: getFacetCallbackUrl(appOrigin).href
	};
}

export type FacetConfig = NonNullable<ReturnType<typeof getFacetConfig>>;

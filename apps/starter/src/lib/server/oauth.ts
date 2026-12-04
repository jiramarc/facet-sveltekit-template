import { createHash } from 'node:crypto';
import type { FacetConfig } from './config';

export function authorizeUrl(config: FacetConfig, state: string, verifier: string) {
	const url = new URL('/OAuth/authorize', config.facetOrigin);
	url.search = new URLSearchParams({
		response_type: 'code',
		client_id: config.clientId,
		redirect_uri: config.callbackUrl,
		code_challenge: createHash('sha256').update(verifier).digest('base64url'),
		code_challenge_method: 'S256',
		state
	}).toString();
	return url;
}

export async function exchangeCode(config: FacetConfig, code: string, verifier: string) {
	const response = await fetch(new URL('/OAuth/token', config.facetOrigin), {
		method: 'POST',
		redirect: 'error',
		cache: 'no-store',
		signal: AbortSignal.timeout(10_000),
		body: new URLSearchParams({
			grant_type: 'authorization_code',
			client_id: config.clientId,
			redirect_uri: config.callbackUrl,
			code_verifier: verifier,
			code
		})
	});
	if (!response.ok) throw new Error('Facet rejected the token exchange.');

	const token: unknown = await response.json();
	if (
		!token ||
		typeof token !== 'object' ||
		!('access_token' in token) ||
		typeof token.access_token !== 'string' ||
		!token.access_token ||
		!('token_type' in token) ||
		typeof token.token_type !== 'string' ||
		token.token_type.toLowerCase() !== 'bearer' ||
		!('expires_in' in token) ||
		typeof token.expires_in !== 'number' ||
		!Number.isSafeInteger(token.expires_in) ||
		token.expires_in <= 0
	) {
		throw new Error('Facet returned an invalid access token response.');
	}

	return { accessToken: token.access_token, expiresIn: token.expires_in };
}

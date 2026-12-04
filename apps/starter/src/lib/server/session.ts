import { randomBytes } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';

const sessionCookie = 'facet_template_session';
const attemptCookie = 'facet_template_oauth';
const attemptLifetime = 600;

export type FacetSession = {
	accessToken: string;
	expiresAt: number;
};

type OAuthAttempt = {
	verifier: string;
	returnTo: string;
	expiresAt: number;
};

const sessions = new Map<string, FacetSession>();
const attempts = new Map<string, OAuthAttempt>();

function pruneExpired(store: Map<string, { expiresAt: number }>) {
	const now = Date.now();
	for (const [key, entry] of store) {
		if (entry.expiresAt <= now) store.delete(key);
	}
}

function setCookie(cookies: Cookies, url: URL, name: string, value: string, maxAge: number) {
	cookies.set(name, value, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: url.protocol === 'https:',
		maxAge
	});
}

export function readSession(cookies: Cookies, url: URL) {
	const id = cookies.get(sessionCookie);
	if (!id) return null;
	const session = sessions.get(id);
	if (session && session.expiresAt > Date.now()) return session;
	endSession(cookies, url);
	return null;
}

export function startSession(cookies: Cookies, url: URL, accessToken: string, expiresIn: number) {
	endSession(cookies, url);
	pruneExpired(sessions);
	const id = randomBytes(32).toString('base64url');
	sessions.set(id, { accessToken, expiresAt: Date.now() + expiresIn * 1000 });
	setCookie(cookies, url, sessionCookie, id, expiresIn);
}

export function endSession(cookies: Cookies, url: URL) {
	const id = cookies.get(sessionCookie);
	if (id) sessions.delete(id);
	cookies.delete(sessionCookie, { path: '/', secure: url.protocol === 'https:' });
}

export function startAttempt(cookies: Cookies, url: URL, returnTo: string) {
	const previous = cookies.get(attemptCookie);
	if (previous) attempts.delete(previous);
	pruneExpired(attempts);

	const state = randomBytes(32).toString('base64url');
	const verifier = randomBytes(32).toString('base64url');
	attempts.set(state, { verifier, returnTo, expiresAt: Date.now() + attemptLifetime * 1000 });
	setCookie(cookies, url, attemptCookie, state, attemptLifetime);
	return { state, verifier };
}

export function takeAttempt(cookies: Cookies, url: URL, state: string | null) {
	const expected = cookies.get(attemptCookie);
	if (!expected) return null;
	const attempt = attempts.get(expected);
	attempts.delete(expected);
	cookies.delete(attemptCookie, { path: '/', secure: url.protocol === 'https:' });
	return state === expected && attempt && attempt.expiresAt > Date.now() ? attempt : null;
}

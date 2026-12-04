import { ApiError } from '@facetapp/sdk';
import { requireApiSession } from '#lib/server/access.ts';
import { apiErrorResponse } from '#lib/server/api-errors.ts';
import { facetClient } from '#lib/server/facet.ts';
import { endSession } from '#lib/server/session.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async (event) => {
	try {
		const session = requireApiSession(event);
		await facetClient(session.accessToken).whoami();
		return Response.json({ authenticated: true });
	} catch (error) {
		if (error instanceof ApiError && error.status === 401) endSession(event.cookies, event.url);
		return apiErrorResponse(error);
	}
};

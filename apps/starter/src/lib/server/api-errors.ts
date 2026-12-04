import { ApiError } from '@facetapp/sdk';

export class ApiProblem extends Error {
	constructor(
		public status: number,
		public code: string,
		message: string
	) {
		super(message);
	}
}

export function apiErrorResponse(error: unknown) {
	if (error instanceof ApiProblem) {
		return Response.json(
			{ error: { code: error.code, message: error.message } },
			{ status: error.status }
		);
	}

	if (error instanceof ApiError) {
		switch (error.status) {
			case 401:
				return apiErrorResponse(
					new ApiProblem(401, 'unauthenticated', 'Sign in with Facet to continue.')
				);
			case 403:
				return apiErrorResponse(new ApiProblem(403, 'forbidden', 'Facet denied this request.'));
			case 404:
				return apiErrorResponse(
					new ApiProblem(404, 'not_found', 'The requested record was not found.')
				);
			default:
				return apiErrorResponse(
					new ApiProblem(502, 'facet_error', 'Facet could not complete this request.')
				);
		}
	}

	console.error('Unexpected API error', error instanceof Error ? error.name : typeof error);
	return apiErrorResponse(
		new ApiProblem(500, 'internal_error', 'The app could not complete this request.')
	);
}

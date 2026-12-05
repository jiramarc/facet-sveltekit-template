import { createFacetClient } from '@facetapp/sdk';
import { ApiProblem } from './api-errors';
import { getFacetConfig } from './config';

export function facetClient(accessToken: string, fetchImpl?: typeof fetch) {
	const config = getFacetConfig();
	if (!config) throw new ApiProblem(503, 'facet_unconfigured', 'Configure Facet to continue.');

	return createFacetClient({
		baseUrl: config.facetOrigin,
		auth: { getToken: () => Promise.resolve(accessToken) },
		fetchImpl
	});
}

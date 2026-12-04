import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	APP_ORIGIN: { schema: (value) => value ?? 'http://localhost:5173' },
	FACET_URL: { schema: (value) => value ?? '' },
	FACET_CLIENT_ID: { schema: (value) => value ?? '' }
});

import { asset, resolve } from '$app/paths';
import { appConfig } from '#lib/app.config.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	const startUrl = new URL(resolve('/(app)'), url).pathname;

	return Response.json(
		{
			id: startUrl,
			name: appConfig.name,
			short_name: appConfig.pwa.shortName,
			description: appConfig.description,
			start_url: startUrl,
			scope: startUrl,
			display: 'standalone',
			theme_color: appConfig.pwa.themeColor,
			background_color: appConfig.pwa.backgroundColor,
			icons: [
				{ src: asset('icons/app-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
				{
					src: asset('icons/app-512.png'),
					sizes: '512x512',
					type: 'image/png',
					purpose: 'any maskable'
				}
			]
		},
		{ headers: { 'Content-Type': 'application/manifest+json' } }
	);
};

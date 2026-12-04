export const appConfig = {
	name: 'Facet SvelteKit Template',
	description: 'A SvelteKit starter for building apps on your Facet instance.',
	theme: {
		defaultMode: 'system'
	},
	navigation: {
		mobileSlots: ['settings', null, null] satisfies readonly [
			string | null,
			string | null,
			string | null
		]
	},
	pwa: {
		shortName: 'Facet Starter',
		themeColor: '#f2cd33',
		backgroundColor: '#ffffff'
	},
	links: {
		github: 'https://github.com/jiramarc/facet-sveltekit-template'
	}
} as const;

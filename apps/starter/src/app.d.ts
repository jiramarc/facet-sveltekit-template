import type { FacetSession } from '#lib/server/session.ts';

declare global {
	namespace App {
		interface Locals {
			session: FacetSession | null;
		}
	}
}

export {};

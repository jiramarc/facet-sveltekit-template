# Facet SvelteKit Template

A Svelte 5 and SvelteKit starter for building an app on your own Facet instance. The app package lives in `apps/starter/`.

## Run locally

Use Node.js 22.18 or newer and pnpm 10.15.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the configured app origin, `http://localhost:5173` by default. Run `pnpm check`, `pnpm lint`, `pnpm format:check`, and `pnpm build` from the workspace root. Use `pnpm format` to apply formatting.

## Connect Facet sign-in

1. In Facet, open **Configure → Apps** and register a web app you host. Set its redirect URI to `http://localhost:5173/auth/callback`, grant access to the doctypes it will use, publish the app, and copy its client ID.
2. Copy `apps/starter/.env.example` to `apps/starter/.env`. Set `FACET_URL` to your Facet origin and `FACET_CLIENT_ID` to the generated client ID. If you use another app origin, update `APP_ORIGIN` and the registered callback together.
3. Start the app with `pnpm dev` and select **Sign in with Facet**. If Facet uses a local Caddy certificate, trust its public root certificate in your browser and start Node with `NODE_EXTRA_CA_CERTS` set to the absolute path of that certificate.

The session lasts until the Facet access token expires, you sign out, or you restart the app. The `GET /api/session` endpoint returns `200` for a Facet session that can make API calls and `401` when sign-in is required.

## Install the app

Open the starter in an installable browser over HTTPS or on localhost. Use the browser's install option to launch the app in its own window. Set the display name, short name, and manifest colors in `apps/starter/src/lib/app.config.ts`. The PWA uses the network for Facet sign-in and records.

The starter theme uses shadcn-svelte preset `b5vnF8Px2`.

See the [implementation plan](plans/0001_facet-sveltekit-template.md) and [project conventions](conventions/).

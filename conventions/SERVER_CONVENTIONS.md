# Server conventions

Keep SvelteKit endpoint handlers in `src/routes/`. Place environment configuration, OAuth and session handling, access-token checks, Facet SDK integration, and shared error handling under `src/lib/server/`. Route handlers handle HTTP input and output and delegate Facet access to server-only code.

## Sessions and permissions

Use Facet OAuth with PKCE and validate OAuth state. Allowlist the configured Facet origin on the SvelteKit redirect and return only to local app paths after the OAuth callback. Keep access tokens in a process-local server session and pass the browser an HTTP-only session cookie. Protected pages return the user to their requested app path after sign-in. Protected API endpoints return `401` when the session is missing or expired. Put sign-in pages in the `(auth)` route group and guarded pages in `(app)`. Keep OAuth endpoints under `routes/auth/`. A server load or action that accesses protected data also checks the session before making its own query, since SvelteKit can run loads in parallel.

Use the effective Facet permission manifest to decide which actions to display. Make Facet calls with the signed-in user's token so Facet applies the current app grant and user role at request time.

## Records API

Use an explicit collection alias in the server registry to map each public URL to an exact Facet domain and doctype. The collection route `/api/<domain>/<plural-doctype>` handles list and create. The record route adds `/<id>` and handles get, update, and delete.

Validate incoming data and map Facet responses to the app's record, pagination, and error shapes. When adding a doctype, use the developer's published Facet domain YAML and scaffold the registry entry, field config, typed data source, and starter page.

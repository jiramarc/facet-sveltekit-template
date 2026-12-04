# Facet SvelteKit template implementation plan

Build a starter that developers can clone, connect to their own Facet instance, and extend with features based on published Facet doctypes. The first release targets local development. The repository will use the MIT license. The owner will create and link the public GitHub repository under their personal account.

## 1. Set up the workspace

- [x] Create a standalone pnpm workspace with one Svelte 5 and SvelteKit TypeScript app in `apps/starter/`.
- [x] Configure Tailwind CSS, shadcn-svelte, date-fns, svelte-check, ESLint for Svelte and TypeScript, and Prettier with Svelte support.
- [x] Add root commands for development, type checking, linting, formatting, and building. Commit the workspace lockfile and an example environment file.

**Verify.** A fresh install can run the checks and build from the workspace root.

## 2. Connect Facet sign-in and protect app routes

- [x] Build a sign-in page and SvelteKit endpoints for Facet OAuth with PKCE and state validation. Keep access tokens in a process-local server session. Give the browser an HTTP-only session cookie.
- [x] Protect pages in the signed-in layout. Preserve the requested app path through sign-in. Protect API endpoints separately and return a consistent `401` response when the session is missing or expired.
- [x] Keep configuration, session handling, access-token checks, the Facet SDK client, and API error mapping in server-only modules under `src/lib/server/`.

**Verify.** Sign in through a protected deep link, return to that link after OAuth, then confirm sign-out and session expiry take effect for pages and API requests. Restarting the app process clears local sessions.

**Result.** Verified against a disposable Facet 0.2.5 instance using the built SvelteKit app. The OAuth round trip returned to the requested URL, the Facet SDK accepted the session, and the protected page and API rejected expired or ended sessions. State mismatch and callback replay were rejected.

## 3. Install UI components, build fields, and assemble the app shell

Each substep has its own implementation approval and a separate approval before its commit and push.

### 3.1 Install the shadcn-svelte component set

- [x] Install the full standard shadcn-svelte component set using the existing `b5vnF8Px2` preset. Keep the generated primitives in `src/lib/components/ui/` and record their dependencies in the workspace lockfile.

**Verify.** List the installed components and run a frozen install, type checks, lint, formatting checks, and the build.

**Result.** The Nova registry installed 62 component groups from the existing preset. A fresh frozen-lockfile install, Svelte type checks, lint, format checks, and the build passed.

### 3.2 Build reusable app fields

- [x] Add `InputField.svelte`, `NumberField.svelte`, `TextareaField.svelte`, `SingleSelectField.svelte`, and `MultipleSelectField.svelte` under the shared app components.
- [x] Use shadcn-svelte Field for labels, descriptions, and validation errors. Use InputGroup for the text and number fields so each can render prefix text or an icon, plus suffix text, an icon, or actions.
- [x] Use the shadcn-svelte Combobox pattern with Command and Popover for both select fields, with single and multiple selection respectively.

**Verify.** Exercise labels, validation messages, keyboard interaction, text and number adornments, and selecting, clearing, and removing options.

**Result.** Verified all five fields in Chrome using an isolated form. Checks covered associated labels and validation messages, input adornments and actions, clearing numbers, keyboard selection, and form submission values for single and multiple selections.

### 3.3 Apply the components to existing pages

- [x] Use the installed UI and shared app components where they fit the existing sign-in and home pages. Use Button and Card for the existing actions and surfaces.
- [x] Add shared shadcn-style typography and handle ready, retry, setup, and wrong-origin sign-in states in private app components. Use a Collapsible for context-specific help and a copyable CodeBlock for the initial environment example.
- [x] Keep SignInCard under the auth cards and share its page frame through the auth route layout. Centralize the app identity, default theme, and project links in `src/lib/app.config.ts`. Add a shared ModeSwitcher to the auth layout, with reusable Light, Dark, and System options.

**Verify.** The sign-in setup instructions, OAuth entry point, and sign-out form still work after the component changes.

**Result.** Chrome checks covered all four sign-in states, keyboard disclosure, copying the setup example, semantic headings, OAuth sign-in and deep-link return through a local test provider, and sign-out. Type checks, lint, formatting, and the build passed.

### 3.4 Build the responsive shell and PWA

- [x] Build a laptop layout with a fixed icon-only rail and a collapsible secondary sidebar. Use a layout controller for sidebar state and let pages or route layouts register a sidebar component with the layout controller. Use Settings to demonstrate a route-specific left sidebar and Appearance to demonstrate a collapsible desktop right sidebar. Use all routes as the default left content and a centered empty state as the default right content.
- [x] Use a collapsible sidebar on tablets. On mobile, place Home first, reserve slots two through four for configured destinations, and place an ellipsis for More last. More opens a shadcn-svelte Drawer with a searchable Command list of every route available to the current user.
- [x] Add a web app manifest and icons for installation and standalone launch. Sign-in and record access use the network.

**Verify.** Check layout, navigation, and keyboard interaction at laptop, tablet, and mobile widths. Install the app in a supported browser and verify standalone launch.

**Result.** Chrome passed the navigation and keyboard checks at 390, 820, and 1280 px, including the route-specific sidebar, mobile route search, and sign-out. Chrome reported no installability errors and launched the starter in standalone app-window mode. The frontend conventions record the Tailwind breakpoints and the shadcn-svelte cursor rule.

## 4. Refine the app shell

See the [approved Step 4 plan](0002_app-shell-refinements.md) for settings, sidebar policies, the account menu, and the command palette.

## 5. Scaffold a feature from a published domain

- [ ] Read local Facet domain YAML for a published domain and let the developer select a doctype. Generate a server-side resource registry entry, field configuration, a typed `BackendDataSource` subclass, and a starter page wired to a reusable CRUD controller. The base class exposes `list()`, `get()`, `create()`, `update()`, and `delete()`.
- [ ] Use explicit, editable collection aliases. The collection route at `/api/<domain>/<plural-doctype>` handles list and create. The record route at `/api/<domain>/<plural-doctype>/<id>` handles get, update, and delete. Shared handlers resolve each resource through the server-side registry and validate incoming data.
- [ ] Return app-owned record, pagination, and error shapes. Use the Facet permission manifest to determine which actions to show. Send record requests to Facet with the signed-in user's token so Facet enforces the effective grant and role permissions.
- [ ] Keep the starter independent of any particular domain. The developer sets up Facet, publishes a domain, and registers an OAuth app with grants for the selected doctype.

**Verify.** Scaffold from published domain YAML and run all five operations as a write-capable user. Use a read-only user to confirm read access, hidden write actions, and server-side rejection of a direct write. Verify that an unregistered collection does not resolve.

## 6. Document and verify the fresh-clone path

- [ ] Write `FRONTEND_CONVENTIONS.md`. Place app components in `src/lib/components/app/<domain>/<doctype>/<component-type>/` and shared app components in `src/lib/components/app/share/`. Use PascalCase for app components, an underscore for private children such as `_RecordForm.svelte`, and kebab-case for TypeScript file names.
- [ ] Document the controller pattern. The parent creates one controller for its component tree and sets it in typed Svelte context. Children read that instance for shared state and actions. Use `*.controller.svelte.ts` for reactive controllers and split out files such as `constants.ts`, `types.ts`, and `index.ts` when they have distinct responsibilities.
- [ ] Write `SERVER_CONVENTIONS.md` for SvelteKit route handlers, sessions, request validation, errors, and how the app calls Facet.
- [ ] Write a shareable getting-started guide covering the Facet setup, domain publishing, OAuth registration, local environment configuration, scaffolding, and verification. Run the guide from a fresh checkout.

**Verify.** A developer can follow the guide from a fresh clone to a signed-in CRUD page using their own published doctype. Workspace checks and build pass.

## Follow-up design round

Use the starter CRUD page as the reference for designing Table, Grid, List, Calendar, and Kanban app components and their future DataView integration. Revisit the shared component contract after the starter is set up.

## References

- [Facet domain files](https://docs.facetapp.tech/build/model/in-files/domain-files/)
- [Facet OAuth sign-in](https://docs.facetapp.tech/build/apps/connect/user-login/)
- [Facet permission manifest](https://docs.facetapp.tech/build/apps/connect/permission-manifest/)
- [SvelteKit routing](https://svelte.dev/docs/kit/routing#server)
- [Svelte context](https://svelte.dev/docs/svelte/context)

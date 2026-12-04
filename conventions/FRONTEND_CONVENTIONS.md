# Frontend conventions

## Files and components

- Put app components under `src/lib/components/app/<domain>/<doctype>/<component-type>/`. Put app-wide components such as `AppSidebar.svelte` and `AppTopBar.svelte` under `src/lib/components/app/share/`. Keep app components and shadcn-svelte primitives in separate directories.
- Use PascalCase for app component filenames. Prefix a component private to its parent with an underscore, such as `_RecordForm.svelte`.
- Use kebab-case for TypeScript filenames. Split files by responsibility when useful. For example, use `constants.ts` for fixed values, `types.ts` for types, and `index.ts` for the folder's public entry point.
- Use `.svelte.ts` for TypeScript modules that use Svelte runes. Name reactive controllers `<feature>.controller.svelte.ts`.

## State and data

A parent creates one controller for its component tree and sets it in typed Svelte context. Children get that instance from context. Keep shared state, derived values, and actions on the controller, and keep rendering in the components.

The controller uses a typed `BackendDataSource` subclass for its feature. The base data source exposes `list()`, `get()`, `create()`, `update()`, and `delete()` against the app's same-origin API. Add domain-specific operations to the subclass.

## Navigation

The layout controller owns shared sidebar state. A route can supply secondary sidebar content through its layout. Mobile navigation reserves the first slot for Home, slots two through four for configured destinations, and the final slot for More. More opens a Drawer containing a searchable Command list of available routes.

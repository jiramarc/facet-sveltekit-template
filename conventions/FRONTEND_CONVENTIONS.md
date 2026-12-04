# Frontend conventions

## Files and components

- Put app components under `src/lib/components/app/<domain>/<doctype>/<component-type>/`. Put app-wide components such as `AppSidebar.svelte` and `AppTopBar.svelte` under `src/lib/components/app/share/`. Keep app components and shadcn-svelte primitives in separate directories.
- Use PascalCase for app component filenames. Prefix a component private to its parent with an underscore, such as `_RecordForm.svelte`. Use a PascalCase import name such as `RecordForm` when rendering that file.
- Use kebab-case for TypeScript filenames. Split files by responsibility when useful. For example, use `constants.ts` for fixed values, `types.ts` for types, and `index.ts` for the folder's public entry point.
- Use `.svelte.ts` for TypeScript modules that use Svelte runes. Name reactive controllers `<feature>.controller.svelte.ts`.
- Import Lucide icons as named exports from `@lucide/svelte`, for example `import { SunIcon } from '@lucide/svelte'`.

## State and data

A parent creates one controller for its component tree and sets it in typed Svelte context. Children get that instance from context. Keep shared state, derived values, and actions on the controller, and keep rendering in the components.

The controller uses a typed `BackendDataSource` subclass for its feature. The base data source exposes `list()`, `get()`, `create()`, `update()`, and `delete()` against the app's same-origin API. Add domain-specific operations to the subclass.

## App configuration

Edit `apps/starter/src/lib/app.config.ts` to set the public app name, description, default theme mode, and project links. The mode accepts `system`, `light`, or `dark`. The root layout publishes the app metadata and initializes ModeWatcher. Use the shared ModeSwitcher or import `modeOptions` from `src/lib/components/app/share/mode-switcher/constants.ts` when adding the same choices to a command palette or account menu. Put server credentials and Facet OAuth settings in environment variables.

## Navigation

The layout controller owns shared sidebar state. A route can supply secondary sidebar content through its layout. Mobile navigation reserves the first slot for Home, slots two through four for configured destinations, and the final slot for More. More opens a Drawer containing a searchable Command list of available routes.

## Typography

Use the shared `Text.svelte` component for app typography. The `as` prop sets the HTML element and defaults to `p`. The `variant` prop sets the visual style and defaults to the style for that element. For example, `<Text as="h1" variant="h3">` keeps the page's top-level heading and uses the compact heading style. Use native list items within list variants and the shadcn-svelte Table components for tabular data.

## Shared form fields

Import `InputField`, `NumberField`, `TextareaField`, `SingleSelectField`, and `MultipleSelectField` from `#lib/components/app/share/fields/index.js`. Give fields a label, pass validation text through `error`, and use `description` for hints. Bind to `value` when the parent needs to read or update the field.

`InputField` and `NumberField` accept `prefixText` and `suffixText`, plus `prefixIcon`, `suffixIcon`, and `suffixActions` snippets. Give interactive suffix actions an accessible label and use button type `button` for actions that should keep the form open. A cleared number or single selection is `null`. A cleared multiple selection is an empty array.

Select options use `{ value, label, disabled? }`. Give a select a `name` to include it in form data. Read a multiple selection with `FormData.getAll(name)`. Enforce required combobox values in the form's validation and pass any message back through `error`.

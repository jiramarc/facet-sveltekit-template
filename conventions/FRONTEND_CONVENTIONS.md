# Frontend conventions

## Files and components

- Put app components under `src/lib/components/app/<domain>/<doctype>/<component-type>/`. Put app-wide components such as `AppLeftSidebar.svelte` and `AppTopBar.svelte` under `src/lib/components/app/share/`. Keep app components and shadcn-svelte primitives in separate directories.
- Start with shadcn-svelte primitives in `src/lib/components/ui/`. Try existing props, variants, and composition first. When a feature belongs in the primitive, extend it while preserving its existing behavior. Use a native HTML element when the available primitives are a poor fit.
- Use PascalCase for app component filenames. Prefix a component private to its parent with an underscore, such as `_RecordForm.svelte`. Use a PascalCase import name such as `RecordForm` when rendering that file.
- Use kebab-case for TypeScript filenames. Split files by responsibility when useful. For example, use `constants.ts` for fixed values, `types.ts` for types, and `index.ts` for the folder's public entry point.
- Use `.svelte.ts` for TypeScript modules that use Svelte runes. Name reactive controllers `<feature>.controller.svelte.ts`.
- Import Lucide icons as named exports from `@lucide/svelte`, for example `import { SunIcon } from '@lucide/svelte'`.

## State and data

A parent creates one controller for its component tree and sets it in typed Svelte context. Children get that instance from context. Keep shared state, derived values, and actions on the controller, and keep rendering in the components.

The protected layout supplies the server-loaded account summary through `AuthProvider.svelte`. Its children read `getAuthContext().account`. The value can be `null` when account details are unavailable. Route handlers and server loads enforce authentication.

The controller uses a typed `BackendDataSource` subclass for its feature. The base data source exposes `list()`, `get()`, `create()`, `update()`, and `delete()` against the app's same-origin API. Add domain-specific operations to the subclass.

## App configuration

Edit `apps/starter/src/lib/app.config.ts` to set the public app name, description, default theme mode, and project links. The mode accepts `system`, `light`, or `dark`. The root layout publishes the app metadata and initializes ModeWatcher. Use the shared ModeSwitcher or import `modeOptions` from `src/lib/components/app/share/mode-switcher/constants.ts` when adding the same choices to a command palette or account menu. Put server credentials and Facet OAuth settings in environment variables.

## Navigation

The layout controller owns shared sidebar state. A page or route layout can register content with `setLeftSidebar(Component, options)` or `setRightSidebar(Component, options)` in `onMount`. Use `open` for the initial state and `showToggle` to control the desktop toggle. Return the registration's cleanup callback to restore the previous registration or the app defaults. Use `BlankSidebar.svelte` when a side has no content. Home opens the default left sidebar and keeps the right sidebar closed with its toggle available. Settings registers its left sidebar and keeps its right sidebar closed with the toggle hidden. Mobile navigation reserves the first slot for Home, slots two through four for configured destinations, and the final slot for More. More opens a Drawer containing a searchable Command list of app routes.

Use `NavigationButton.svelte` for app navigation links. It provides a start-aligned row by default, an icon-only presentation with a tooltip for the desktop rail, and a stacked icon and label for mobile tabs. Rows match the exact page by default. Primary navigation can include descendant routes. The root layout provides the tooltip context.

### Viewport references

Use Tailwind's default breakpoints for the app shell. The root layout provides `getViewportController()` to app and auth components. Use its reactive `isMobile`, `isTablet`, and `isDesktop` values for behavior. Before the browser mounts, `current` is `null`. Use CSS for responsive layout and keep the controller thresholds aligned with Tailwind.

| Layout | Viewport width | Browser check |
| --- | --- | --- |
| Mobile | Below `md` (768 px) | 390 × 844 |
| Tablet | `md` (768 px) through widths below `lg` (1024 px) | 820 × 900 |
| Laptop | `lg` (1024 px) and up | 1280 × 900 |

Register destinations in `src/lib/components/app/share/layout/navigation.ts`. Set the three optional mobile slots in `app.config.ts` by route ID. Use `null` for an empty slot. Settings registers its sidebar policy in the route layout, so all Settings pages share it.

The root stylesheet uses the [shadcn-svelte cursor rule](https://www.shadcn-svelte.com/docs/components/button#cursor) for enabled buttons and button roles.

The signed-in layout loads an account summary from Facet on the server. Reuse `AccountDropdown.svelte` in the desktop rail and in the top bar on tablet and mobile. Use the account menu for Profile, Appearance, Settings, and Sign out. Settings also has a shortcut above the account avatar on desktop and appears in mobile More. The account submenu and the standalone ModeSwitcher share the same mode items.

Register app commands in the explicit index under `src/lib/commands/`. Give each command a kebab-case ID, a label, and an optional group and shortcut. Use `isAvailable` for viewport and layout constraints. The signed-in shell registers commands once. The palette and keyboard handler both use the command controller. Shortcuts default to Command on macOS and Control on other platforms. Desktop sidebar bindings use Shift with the comma (left) and period (right) keys. The bindings respect the same availability rules as the palette and skip editable controls.

Use `TooltipButton.svelte` for a button with a tooltip and an optional shortcut badge. It defaults to a small ghost button and accepts regular Button props. A custom `trigger` snippet receives the tooltip bindings to spread onto its interactive element. The `shortcut` text displays the key combination. Bind the behavior in the command registry and pass `aria-keyshortcuts` where applicable.

## Typography

Use the shared `Text.svelte` component for app typography. The `as` prop sets the HTML element and defaults to `p`. The `variant` prop sets the visual style and defaults to the style for that element. For example, `<Text as="h1" variant="h3">` keeps the page's top-level heading and uses the compact heading style. Use native list items within list variants and the shadcn-svelte Table components for tabular data.

Use `SettingItem.svelte` for a shadcn-svelte Item with a title, optional description, and `action` snippet. Use the snippet for a read-only value or a control with an accessible name. The row stacks the control under the description on narrow screens. Use `<ModeSwitcher trigger="labeled" />` to show the selected mode in a settings row. The default trigger is icon-only.

## Shared form fields

Import `InputField`, `NumberField`, `TextareaField`, `SingleSelectField`, and `MultipleSelectField` from `#lib/components/app/share/fields/index.js`. Use `label` for a visible label. When omitting it, give the control an accessible name with `aria-label` or `aria-labelledby`. Pass validation text through `error` and use `description` for hints. Bind to `value` when the parent needs to read or update the field.

`InputField` and `NumberField` accept `prefixText` and `suffixText`, plus `prefixIcon`, `suffixIcon`, and `suffixActions` snippets. Give interactive suffix actions an accessible label and use button type `button` for actions that should keep the form open. A cleared number or single selection is `null`. A cleared multiple selection is an empty array.

Select options use `{ value, label, disabled? }`. Give a select a `name` to include it in form data. Read a multiple selection with `FormData.getAll(name)`. Enforce required combobox values in the form's validation and pass any message back through `error`.

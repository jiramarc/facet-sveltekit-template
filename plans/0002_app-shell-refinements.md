# Step 4. Refine the app shell

This plan extends the [Facet SvelteKit template roadmap](0001_facet-sveltekit-template.md).
Published-domain CRUD moves to Step 5 and the fresh-clone guide moves to Step 6.

## 4.1 Settings and sidebar policies

- [x] Add `showToggle` to both sidebar states. Each layout or page can register its own component, initial open state, and toggle visibility.
- [x] Open the left sidebar and close the right on Home. Allow both desktop toggles.
- [x] Open the Settings left sidebar. Close the right sidebar, supply `BlankSidebar.svelte`, and hide the right toggle throughout Settings. The blank component can be registered on either side.
- [x] Add `SettingItem.svelte` on shadcn-svelte Item with a title, optional description, and consumer-provided `action` snippet. Use it for color mode in Appearance with an outlined trigger that shows the current mode and a chevron. Remove the theme control from the top bar.

**Verify.** Navigate between Home, Settings, and Appearance. Check the destination policies, keyboard toggles, and theme controls at desktop and narrow widths.

**Result.** Chrome verified the Home defaults, Settings right sidebar lock, keyboard toggles, and Appearance controls across desktop, tablet, and mobile. Svelte Check, ESLint, Prettier, and the production build passed.

## 4.2 Account menu and Profile

- [x] Add a shadcn-svelte account dropdown to the bottom of the desktop rail. Make the same menu available from the top bar on tablet and mobile.
- [x] Fetch the signed-in account from Facet on the server. Share the account summary through the protected layout's `AuthProvider.svelte`. Display the account name, initials avatar, and active role when available.
- [x] Group Profile, the Appearance mode submenu, and Settings below the account header, then Sign out in its own section. Link Profile to a read-only `/settings/profile` page built with `SettingItem`.
- [x] Place Settings above the account avatar on the desktop rail. Keep it in mobile More and the account menu, and leave its default mobile tab available for another destination.
- [x] Remove the Home logout card and the sign-out action in mobile More once the account menu is available on every viewport.

**Verify.** Open and navigate the menu with a keyboard and touch. Check the profile, Settings link, and sign-out.

**Result.** Chrome verified the Profile and Settings links, keyboard and touch sign-out, and mobile route search across desktop, tablet, and mobile with a local Facet OAuth and account fixture. It also verified the fallback when Facet account details are unavailable. Svelte Check, ESLint, Prettier, and the production build passed.

## 4.3 App search and commands

- [x] Center `AppSearchBar` in `AppTopBar` and open a shadcn-svelte Command dialog.
- [x] Group registered routes under Navigation, Light, Dark, and System under Appearance, and enabled app commands under App actions.
- [x] Give each command a TypeScript file with a stable kebab-case ID and register it through an explicit index at signed-in shell startup. Share the registry between the palette and one keyboard listener.
- [x] Bind search to Command+K on macOS and Ctrl+K elsewhere. Display shortcuts for the platform. Include commands for opening search and Settings and toggling available sidebars. Use `Cmd+Shift+,` and `Cmd+Shift+.` for the left and right sidebars on macOS, with Control on other platforms. Show the sidebar shortcuts in the palette and in the toggle tooltips. Open Settings from the palette.
- [x] Exclude the right sidebar command while in Settings and ensure it cannot run there.
- [x] Provide the viewport controller from the root layout so responsive overlays and commands share the same breakpoints.

**Verify.** Search and execute a route, a mode, and a sidebar command. Check the search shortcut and keyboard dismissal, and confirm the right sidebar stays closed in Settings.

**Result.** Chrome verified the centered trigger, grouped search results, platform-specific shortcuts, focus on open and close, route and mode selection, and sidebar actions. The right-sidebar command stayed unavailable in Settings. Checks covered desktop, tablet, and mobile viewports.

## 4.4 Floating AI assistant UI

- [ ] Define the floating assistant launcher and panel, including responsive placement and keyboard behavior.
- [ ] Agree on the assistant integration and conversation behavior before implementation.

## 4.5 Custom themes

- [ ] Define the custom theme controls, preview, and persistence with the user before implementation.

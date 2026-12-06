import { createContext } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import type { AppCommand } from './types.js';

export class CommandController {
	searchOpen = $state(false);
	isMac = $state(false);
	#commands = new SvelteMap<string, AppCommand>();

	get commands() {
		return Array.from(this.#commands.values());
	}

	register(command: AppCommand) {
		if (this.#commands.has(command.id)) throw new Error('Duplicate app command: ' + command.id);
		this.#commands.set(command.id, command);
	}

	run(id: string) {
		const command = this.#commands.get(id);
		if (command && command.isAvailable?.() !== false) return command.run();
	}

	shortcutLabel(shortcut: NonNullable<AppCommand['shortcut']>) {
		const prefix = this.isMac ? '⌘' : 'Ctrl+';
		const shift = shortcut.shift ? (this.isMac ? '⇧' : 'Shift+') : '';
		return prefix + shift + shortcut.key.toUpperCase();
	}

	shortcutAriaLabel(shortcut: NonNullable<AppCommand['shortcut']>) {
		const modifier = this.isMac ? 'Meta' : 'Control';
		const shift = shortcut.shift ? 'Shift+' : '';
		const key = shortcut.key.length === 1 ? shortcut.key.toUpperCase() : shortcut.key;
		return modifier + '+' + shift + key;
	}

	handleKeydown(event: KeyboardEvent) {
		if (event.defaultPrevented || event.repeat || event.isComposing || event.altKey) return;
		if (this.isMac ? !event.metaKey || event.ctrlKey : !event.ctrlKey || event.metaKey) return;
		if (
			event.target instanceof Element &&
			event.target.closest(
				'input, textarea, select, [contenteditable]:not([contenteditable="false"])'
			)
		)
			return;

		const command = this.commands.find((item) => {
			const { shortcut } = item;
			if (!shortcut || Boolean(shortcut.shift) !== event.shiftKey) return false;

			// Shift can change a punctuation key's reported character.
			const matchesKey = shortcut.code
				? event.code === shortcut.code
				: event.key.toLowerCase() === shortcut.key.toLowerCase();
			return matchesKey && item.isAvailable?.() !== false;
		});
		if (!command) return;

		event.preventDefault();
		void this.run(command.id);
	}
}

export const [getCommandController, setCommandController] = createContext<CommandController>();

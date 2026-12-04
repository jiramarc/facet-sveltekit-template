import type { LucideIcon } from '@lucide/svelte';
import type { Snippet } from 'svelte';

export type FieldProps = {
	label?: string;
	id?: string;
	description?: string;
	error?: string;
	required?: boolean;
	class?: string;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	'aria-describedby'?: string;
};

export type InputAdornments = {
	prefixText?: string;
	prefixIcon?: LucideIcon;
	suffixText?: string;
	suffixIcon?: LucideIcon;
	suffixActions?: Snippet;
};

export type SelectOption = {
	value: string;
	label: string;
	disabled?: boolean;
};

export type SelectFieldProps = FieldProps & {
	options: readonly SelectOption[];
	placeholder?: string;
	name?: string;
	disabled?: boolean;
	clearable?: boolean;
};

export type FieldControlAttributes = {
	id: string;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	'aria-describedby': string | undefined;
	'aria-invalid': true | undefined;
};

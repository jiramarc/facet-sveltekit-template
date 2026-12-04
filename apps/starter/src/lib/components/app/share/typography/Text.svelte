<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { tv, type VariantProps } from 'tailwind-variants';

	const textVariants = tv({
		variants: {
			variant: {
				h1: 'text-4xl font-extrabold tracking-tight scroll-m-20 text-balance',
				h2: 'text-3xl font-semibold tracking-tight scroll-m-20 border-b pb-2 first:mt-0',
				h3: 'text-2xl font-semibold tracking-tight scroll-m-20',
				h4: 'text-xl font-semibold tracking-tight scroll-m-20',
				h5: 'text-lg font-semibold tracking-tight scroll-m-20',
				h6: 'text-base font-semibold tracking-tight scroll-m-20',
				p: 'leading-7 [&:not(:first-child)]:mt-6',
				blockquote: 'border-s-2 ps-6 mt-6 italic',
				'inline-code': 'rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold',
				lead: 'text-xl text-muted-foreground',
				large: 'font-semibold text-lg',
				small: 'leading-none font-medium text-sm',
				muted: 'text-muted-foreground text-sm',
				list: 'my-6 ms-6 list-disc [&>li]:mt-2',
				'ordered-list': 'my-6 ms-6 list-decimal [&>li]:mt-2',
				plain: ''
			}
		}
	});

	type Variant = NonNullable<VariantProps<typeof textVariants>['variant']>;
	const defaultVariants = {
		h1: 'h1',
		h2: 'h2',
		h3: 'h3',
		h4: 'h4',
		h5: 'h5',
		h6: 'h6',
		p: 'p',
		blockquote: 'blockquote',
		code: 'inline-code',
		small: 'small',
		ul: 'list',
		ol: 'ordered-list',
		div: 'plain',
		span: 'plain'
	} satisfies Record<string, Variant>;

	let {
		as = 'p',
		variant,
		class: className,
		children,
		...attributes
	}: Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> & {
		as?: keyof typeof defaultVariants;
		variant?: Variant;
		class?: string;
		children?: Snippet;
	} = $props();
</script>

<svelte:element
	this={as}
	{...attributes}
	class={textVariants({ variant: variant ?? defaultVariants[as], class: className })}
>
	{@render children?.()}
</svelte:element>

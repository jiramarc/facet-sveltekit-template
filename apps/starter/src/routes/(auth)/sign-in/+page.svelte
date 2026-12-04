<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Sign in · Facet SvelteKit Template</title>
</svelte:head>

<main class="grid min-h-dvh place-items-center p-6">
	<section class="w-full max-w-lg space-y-5 rounded-lg border bg-card p-6 text-card-foreground">
		<h1 class="text-2xl font-semibold tracking-tight">Sign in to your app</h1>

		{#if data.failed}
			<p role="alert" class="text-sm text-destructive">
				Facet couldn't complete sign-in. Check the callback settings below, then try again.
			</p>
		{/if}

		{#if data.configured}
			<form method="GET" action={resolve('/auth/login')}>
				<input name="returnTo" type="hidden" value={data.returnTo} />
				<button
					type="submit"
					class="inline-flex rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				>
					Sign in with Facet
				</button>
			</form>
		{:else if data.preferredOrigin}
			<p class="text-sm text-muted-foreground">
				Open the app at {data.preferredOrigin} to sign in.
			</p>
		{:else}
			<p class="text-sm text-muted-foreground">
				Set the Facet URL and OAuth client ID to enable sign-in.
			</p>
		{/if}

		<details class="border-t pt-4 text-sm" open={!data.configured || data.failed}>
			<summary class="cursor-pointer font-medium">Facet setup and callback settings</summary>
			<ol class="mt-4 list-decimal space-y-3 ps-5 text-muted-foreground">
				<li>In Facet, open <strong>Configure → Apps</strong> and register a web app you host.</li>
				<li>
					In <strong>Origins and Redirects</strong>, enter these values.
					<dl
						class="mt-2 grid gap-x-4 gap-y-1 rounded-md bg-muted p-3 text-foreground sm:grid-cols-[auto_1fr]"
					>
						<dt class="font-medium">Redirect domains</dt>
						<dd><code class="break-all">{data.setup.appOrigin}</code></dd>
						<dt class="font-medium">Redirect path</dt>
						<dd><code class="break-all">{data.setup.redirectPath}</code></dd>
						<dt class="font-medium">Allowed origins</dt>
						<dd><code class="break-all">{data.setup.appOrigin}</code></dd>
						<dt class="font-medium">Full redirect URI</dt>
						<dd><code class="break-all">{data.setup.redirectUri}</code></dd>
					</dl>
					<p class="mt-2">Facet matches the registered callback path exactly.</p>
				</li>
				<li>
					Grant read access to a published doctype your Facet role can read. Publish the app and
					copy its client ID.
				</li>
				<li>
					Copy <code>apps/starter/.env.example</code> to <code>apps/starter/.env</code> if needed.
					Set <code>APP_ORIGIN</code> to the origin above, <code>FACET_URL</code> to your Facet
					origin, and <code>FACET_CLIENT_ID</code> to the client ID. Restart the starter.
				</li>
				<li>
					If Facet uses a local certificate, trust its CA in your browser and set
					<code>NODE_EXTRA_CA_CERTS</code> to the CA certificate path when starting the app.
				</li>
			</ol>
		</details>
	</section>
</main>

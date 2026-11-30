<script lang="ts">
	import { resolve } from '$app/paths';

	let { data, children } = $props();
</script>

<header>
	<nav aria-label="Main">
		<a href={resolve('/')} aria-current={data.path === '/' ? 'page' : undefined}>Home</a>
		<a href={resolve('/(app)/dashboard')}>Dashboard</a>
		<a href={resolve('/(app)/admin')}>Admin</a>
		<a href={resolve('/(app)/admin/billing')}>Billing</a>
		<a href={resolve('/(app)/(beta)/labs')}>Labs</a>
		{#if data.user}
			<a href={resolve('/(app)/users/[id]', { id: data.user.id })}>My profile</a>
		{/if}
	</nav>
	<p data-testid="session">
		{#if data.user}
			Signed in as <strong>{data.user.name}</strong> ({data.user.role}{data.user.beta
				? ', beta'
				: ''}) · <a href={resolve('/auth/sign-out')} data-sveltekit-reload>Sign out</a>
		{:else}
			Signed out · <a href={resolve('/login')}>Sign in</a>
		{/if}
	</p>
</header>

<main>
	{@render children()}
</main>

<style>
	:global(body) {
		font-family: system-ui, sans-serif;
		line-height: 1.5;
		max-width: 48rem;
		margin: 0 auto;
		padding: 1rem;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
	}
	header {
		border-bottom: 1px solid #ddd;
		margin-bottom: 1rem;
	}
</style>

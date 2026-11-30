<script lang="ts">
	import { resolve } from '$app/paths';

	let { data } = $props();
</script>

<h1>Sign in</h1>
<p>Pick a demo user:</p>
<ul>
	{#each data.users as user (user.id)}
		<li>
			<a
				href={resolve(`/auth/sign-in?${new URLSearchParams({ as: user.id, next: data.next })}`)}
				data-sveltekit-reload
			>
				{user.name}
			</a>
			({user.role}{user.beta ? ', beta' : ''})
		</li>
	{/each}
</ul>

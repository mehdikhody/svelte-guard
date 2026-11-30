<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<h1>svelte-guard demo</h1>
<ul>
	<li>
		<a href={resolve('/dashboard')}>/dashboard</a>: redirects to /login without a
		<code>session</code> cookie
	</li>
	<li><a href={resolve('/login')}>/login</a>: redirects to /dashboard once signed in</li>
	<li>
		<a href={resolve('/api/users')}>/api/users</a>: needs
		<code>Authorization: Bearer demo-token</code>
	</li>
	<li>
		<a href={resolve('/api/users/[id]', { id: '43' })}>/api/users/43</a>: same, and only user 43
	</li>
</ul>

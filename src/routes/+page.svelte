<h1>svelte-guard demo</h1>
<p>
	Sign in as different users and try each page. Every rule below is one <code>-guard.ts</code> file.
</p>

<ul>
	<li><strong>/login</strong>, guest only: signed-in users are sent on.</li>
	<li><strong>/dashboard</strong>, <code>(app)</code> group: any signed-in user.</li>
	<li><strong>/admin</strong>, role: Alice (owner) and Bob (admin).</li>
	<li><strong>/admin/billing</strong>, stricter child guard: Alice (owner) only.</li>
	<li><strong>/labs</strong>, <code>(beta)</code> feature flag: Alice and Carol.</li>
	<li><strong>/users/[id]</strong>, ownership: that user, or an admin.</li>
	<li>
		<strong>/api/**</strong>, bearer token: <code>read-token</code> or <code>write-token</code>.
	</li>
	<li><strong>DELETE /api/users/[id]</strong>, per method: <code>write-token</code> only.</li>
</ul>

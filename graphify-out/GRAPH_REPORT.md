# Graph Report - svelte-guard  (2026-11-30)

## Corpus Check
- 62 files · ~16,062 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 331 nodes · 408 edges · 28 communities (18 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d61e8402`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- users.ts
- devDependencies
- Rules
- svelte-guard
- compilerOptions
- Available Svelte MCP Tools:
- Svelte frontend standards
- scripts
- caveman-commit
- Setup SvelteKit
- Setup project
- @sveltejs/kit
- types.ts
- Architecture: strict layering
- @playwright/test
- ref_app
- [2.0.0] - 2026-11-30
- Ponytail
- dashboard/+page.svelte
- [id]/+page.svelte

## God Nodes (most connected - your core abstractions)
1. `scripts` - 13 edges
2. `@sveltejs/kit` - 13 edges
3. `svelte-guard` - 13 edges
4. `Guard` - 12 edges
5. `compilerOptions` - 11 edges
6. `Rules` - 10 edges
7. `Setup SvelteKit` - 10 edges
8. `Architecture: strict layering` - 10 edges
9. `Setup project` - 9 edges
10. `USERS` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Typed route params` --references--> `Guard`  [INFERRED]
  README.md → src/lib/types.ts
- `6. Permissions layer — `#lib/permissions.ts` (when roles are used)` --references--> `AuthHook()`  [INFERRED]
  .agents/skills/sveltekit-standards/SKILL.md → src/demo/auth.hook.ts
- `Architecture: strict layering` --references--> `AuthHook()`  [INFERRED]
  .agents/skills/sveltekit-standards/SKILL.md → src/demo/auth.hook.ts
- `Added` --references--> `createGuardHook()`  [INFERRED]
  CHANGELOG.md → src/lib/create-guard-hook.ts
- `Added` --references--> `GuardHookOptions`  [INFERRED]
  CHANGELOG.md → src/lib/types.ts

## Import Cycles
- None detected.

## Communities (28 total, 10 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (41): gitignorePath, author, email, name, url, exports, files, imports (+33 more)

### Community 1 - "users.ts"
Cohesion: 0.09
Nodes (20): @sveltejs/adapter-auto, vitest, App, Locals, API_TOKENS, apiScope(), DemoUser, hasRole() (+12 more)

### Community 2 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, eslint, @eslint/compat, eslint-config-prettier, @eslint/js, eslint-plugin-svelte, globals, @playwright/test (+15 more)

### Community 3 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 4 - "svelte-guard"
Cohesion: 0.11
Nodes (18): Combining with other hooks, Contributing, Demo, Error pages, Examples, How guards run, Install, License (+10 more)

### Community 5 - "compilerOptions"
Cohesion: 0.13
Nodes (14): $app/tsconfig, compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution (+6 more)

### Community 6 - "Available Svelte MCP Tools:"
Cohesion: 0.17
Nodes (11): 1. list-sections, 2. get-documentation, 3. svelte-autofixer, 4. playground-link, Agent skills, Available Svelte MCP Tools:, Domain docs, graphify (+3 more)

### Community 7 - "Svelte frontend standards"
Cohesion: 0.10
Nodes (18): Before writing code (`ponytail`), Changelog, Commits (`caveman-commit`), Grilling (`grilling`, `grill-me`, `grill-with-docs`), Token efficiency (`caveman`), Working standards, 1. Required frontend companion skills, 2. Frontend `sv` add-ons (+10 more)

### Community 8 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, check, check:watch, dev, format, lint, package (+5 more)

### Community 9 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 10 - "Setup SvelteKit"
Cohesion: 0.18
Nodes (10): 1. Base setup (`setup-project`), 2. Create the SvelteKit app (`sv create`), 3. Add-ons (`sv add`), 4. Svelte & SvelteKit standards skills, 5. `shadcn-svelte` and Persian font, 6. Minimal architecture wiring, 7. Checks and commits, 8. Report (+2 more)

### Community 11 - "Setup project"
Cohesion: 0.20
Nodes (9): 1. Where to set up, 2. Git, 3. Skills, 4. Working standards (`AGENTS.md` and `CLAUDE.md`), 5. Matt Pocock skills config, 6. graphify, 7. Commits, 8. Report (+1 more)

### Community 12 - "@sveltejs/kit"
Cohesion: 0.14
Nodes (5): @sveltejs/kit, safeNext(), USERS, GET(), guard()

### Community 13 - "types.ts"
Cohesion: 0.20
Nodes (14): Added, covers(), createGuardHook(), depth(), LoadGuards(), CoveredRoutes, Dirs, GlobFiles (+6 more)

### Community 17 - "Architecture: strict layering"
Cohesion: 0.18
Nodes (11): 1. Schema layer — `#lib/schema/*.schema.ts`, 2. DB schema layer — `#lib/server/db/schema/*.schema.ts`, 3. Query layer — `#lib/server/db/query/*.query.ts`, 4. Service layer — `#lib/server/services/*.service.ts`, 5. Remote layer — `*.remote.ts`, 6. Permissions layer — `#lib/permissions.ts` (when roles are used), Architecture: strict layering, `#lib/server/logger.ts` (+3 more)

### Community 18 - "@playwright/test"
Cohesion: 0.33
Nodes (5): as(), sameOrigin(), expectForbidden(), signIn(), @playwright/test

### Community 20 - "[2.0.0] - 2026-11-30"
Cohesion: 0.29
Nodes (6): [2.0.0] - 2026-11-30, Changed, Changelog, Fixed, Removed, [Unreleased]

### Community 21 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

## Knowledge Gaps
- **13 isolated node(s):** `svelte`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `eslint` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 214 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@sveltejs/kit` connect `@sveltejs/kit` to `package.json`, `Architecture: strict layering`, `types.ts`, `users.ts`?**
  _High betweenness centrality (0.242) - this node is a cross-community bridge._
- **What connects `svelte`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0507399577167019 - nodes in this community are weakly interconnected._
- **Why does `AuthHook()` connect `Architecture: strict layering` to `users.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09176788124156546 - nodes in this community are weakly interconnected._
- **Why does `Architecture: strict layering` connect `Architecture: strict layering` to `Svelte frontend standards`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
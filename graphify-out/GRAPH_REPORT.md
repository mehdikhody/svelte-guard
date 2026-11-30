# Graph Report - svelte-guard  (2026-11-30)

## Corpus Check
- 42 files · ~12,834 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 272 nodes · 295 edges · 24 communities (15 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9862562e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- create-guard-hook.ts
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
- app.d.ts
- Architecture: strict layering
- [2.0.0] - 2026-11-30
- Ponytail

## God Nodes (most connected - your core abstractions)
1. `scripts` - 11 edges
2. `compilerOptions` - 11 edges
3. `svelte-guard` - 11 edges
4. `Rules` - 10 edges
5. `Setup SvelteKit` - 10 edges
6. `Setup project` - 9 edges
7. `Architecture: strict layering` - 9 edges
8. `Guard` - 8 edges
9. `Svelte frontend standards` - 7 edges
10. `@sveltejs/kit` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Typed route params` --references--> `Guard`  [INFERRED]
  README.md → src/lib/types.ts
- `Added` --references--> `createGuardHook()`  [INFERRED]
  CHANGELOG.md → src/lib/create-guard-hook.ts
- `Added` --references--> `Guard`  [INFERRED]
  CHANGELOG.md → src/lib/types.ts
- `Added` --references--> `GuardHookOptions`  [INFERRED]
  CHANGELOG.md → src/lib/types.ts
- `createGuardHook()` --calls--> `LoadGuards()`  [EXTRACTED]
  src/lib/create-guard-hook.ts → src/lib/load-guard.ts

## Import Cycles
- None detected.

## Communities (24 total, 9 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (41): gitignorePath, author, email, name, url, exports, files, imports (+33 more)

### Community 1 - "create-guard-hook.ts"
Cohesion: 0.11
Nodes (16): Added, @sveltejs/adapter-auto, @sveltejs/kit, vitest, guards, handle, covers(), createGuardHook() (+8 more)

### Community 2 - "devDependencies"
Cohesion: 0.09
Nodes (22): devDependencies, eslint, @eslint/compat, eslint-config-prettier, @eslint/js, eslint-plugin-svelte, globals, prettier (+14 more)

### Community 3 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 4 - "svelte-guard"
Cohesion: 0.12
Nodes (16): Combining with other hooks, Contributing, Examples, How guards run, Install, License, `onDeny`, Options (+8 more)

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
Cohesion: 0.18
Nodes (11): scripts, build, check, check:watch, dev, format, lint, package (+3 more)

### Community 9 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 10 - "Setup SvelteKit"
Cohesion: 0.18
Nodes (10): 1. Base setup (`setup-project`), 2. Create the SvelteKit app (`sv create`), 3. Add-ons (`sv add`), 4. Svelte & SvelteKit standards skills, 5. `shadcn-svelte` and Persian font, 6. Minimal architecture wiring, 7. Checks and commits, 8. Report (+2 more)

### Community 11 - "Setup project"
Cohesion: 0.20
Nodes (9): 1. Where to set up, 2. Git, 3. Skills, 4. Working standards (`AGENTS.md` and `CLAUDE.md`), 5. Matt Pocock skills config, 6. graphify, 7. Commits, 8. Report (+1 more)

### Community 17 - "Architecture: strict layering"
Cohesion: 0.20
Nodes (10): 1. Schema layer — `#lib/schema/*.schema.ts`, 2. DB schema layer — `#lib/server/db/schema/*.schema.ts`, 3. Query layer — `#lib/server/db/query/*.query.ts`, 4. Service layer — `#lib/server/services/*.service.ts`, 5. Remote layer — `*.remote.ts`, 6. Permissions layer — `#lib/permissions.ts` (when roles are used), Architecture: strict layering, `#lib/server/logger.ts` (+2 more)

### Community 20 - "[2.0.0] - 2026-11-30"
Cohesion: 0.29
Nodes (6): [2.0.0] - 2026-11-30, Changed, Changelog, Fixed, Removed, [Unreleased]

### Community 21 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

## Knowledge Gaps
- **13 isolated node(s):** `svelte`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `eslint` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 193 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@sveltejs/kit` connect `create-guard-hook.ts` to `package.json`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `svelte`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0507399577167019 - nodes in this community are weakly interconnected._
- **Why does `Guard` connect `create-guard-hook.ts` to `svelte-guard`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `create-guard-hook.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
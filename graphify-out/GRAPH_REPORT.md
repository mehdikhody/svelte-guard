# Graph Report - svelte-guard  (2026-11-30)

## Corpus Check
- 39 files · ~16,016 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 217 nodes · 236 edges · 21 communities (12 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5345fbb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- index.ts
- devDependencies
- Svelte frontend standards
- SvelteGuard: Route Guards for SvelteKit
- compilerOptions
- Available Svelte MCP Tools:
- Setup SvelteKit
- scripts
- Setup project
- Architecture: strict layering
- author
- app.d.ts

## God Nodes (most connected - your core abstractions)
1. `scripts` - 11 edges
2. `compilerOptions` - 11 edges
3. `SvelteGuard: Route Guards for SvelteKit` - 11 edges
4. `Setup SvelteKit` - 10 edges
5. `Setup project` - 9 edges
6. `Architecture: strict layering` - 9 edges
7. `Guard` - 8 edges
8. `Svelte frontend standards` - 7 edges
9. `Working standards` - 6 edges
10. `@sveltejs/kit` - 5 edges

## Surprising Connections (you probably didn't know these)
- `2. Register Guards` --references--> `createGuardHook()`  [INFERRED]
  README.md → src/lib/create-guard-hook.ts
- `1. Create Guard Files` --references--> `Guard`  [INFERRED]
  README.md → src/lib/types.ts
- `createGuardHook()` --calls--> `LoadGuards()`  [EXTRACTED]
  src/lib/create-guard-hook.ts → src/lib/load-guard.ts

## Import Cycles
- None detected.

## Communities (21 total, 9 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (36): gitignorePath, exports, files, imports, #lib, keywords, license, name (+28 more)

### Community 1 - "index.ts"
Cohesion: 0.11
Nodes (13): @sveltejs/adapter-auto, @sveltejs/kit, vitest, guards, handle, createGuardHook(), LoadGuards(), GlobFiles (+5 more)

### Community 2 - "devDependencies"
Cohesion: 0.09
Nodes (22): devDependencies, eslint, @eslint/compat, eslint-config-prettier, @eslint/js, eslint-plugin-svelte, globals, prettier (+14 more)

### Community 3 - "Svelte frontend standards"
Cohesion: 0.10
Nodes (18): Before writing code (`ponytail`), Changelog, Commits (`caveman-commit`), Grilling (`grilling`, `grill-me`, `grill-with-docs`), Token efficiency (`caveman`), Working standards, 1. Required frontend companion skills, 2. Frontend `sv` add-ons (+10 more)

### Community 4 - "SvelteGuard: Route Guards for SvelteKit"
Cohesion: 0.12
Nodes (15): 1. Create Guard Files, 2. Register Guards, Advanced Configuration, API Endpoint Guard, Basic Protected Route Guard, Contributing, Directory Structure Example, Example Guards (+7 more)

### Community 5 - "compilerOptions"
Cohesion: 0.13
Nodes (14): $app/tsconfig, compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution (+6 more)

### Community 6 - "Available Svelte MCP Tools:"
Cohesion: 0.17
Nodes (11): 1. list-sections, 2. get-documentation, 3. svelte-autofixer, 4. playground-link, Agent skills, Available Svelte MCP Tools:, Domain docs, graphify (+3 more)

### Community 7 - "Setup SvelteKit"
Cohesion: 0.18
Nodes (10): 1. Base setup (`setup-project`), 2. Create the SvelteKit app (`sv create`), 3. Add-ons (`sv add`), 4. Svelte & SvelteKit standards skills, 5. `shadcn-svelte` and Persian font, 6. Minimal architecture wiring, 7. Checks and commits, 8. Report (+2 more)

### Community 8 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, check, check:watch, dev, format, lint, package (+3 more)

### Community 9 - "Setup project"
Cohesion: 0.20
Nodes (9): 1. Where to set up, 2. Git, 3. Skills, 4. Working standards (`AGENTS.md` and `CLAUDE.md`), 5. Matt Pocock skills config, 6. graphify, 7. Commits, 8. Report (+1 more)

### Community 10 - "Architecture: strict layering"
Cohesion: 0.20
Nodes (10): 1. Schema layer — `#lib/schema/*.schema.ts`, 2. DB schema layer — `#lib/server/db/schema/*.schema.ts`, 3. Query layer — `#lib/server/db/query/*.query.ts`, 4. Service layer — `#lib/server/services/*.service.ts`, 5. Remote layer — `*.remote.ts`, 6. Permissions layer — `#lib/permissions.ts` (when roles are used), Architecture: strict layering, `#lib/server/logger.ts` (+2 more)

### Community 11 - "author"
Cohesion: 0.50
Nodes (4): author, email, name, url

## Knowledge Gaps
- **13 isolated node(s):** `svelte`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `eslint` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 156 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@sveltejs/kit` connect `index.ts` to `package.json`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `svelte`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.058029689608636977 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `Svelte frontend standards` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
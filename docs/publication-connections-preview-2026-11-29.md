# Publication connections preview · 29 November 2026

Local preview only, based on origin/main at 6fa21df. No push or deployment.
Worktree: `/private/tmp/skills-publication-preview-2026-11-29`.
Branch: `codex/publication-connections-preview`.
Local preview: loopback interface, port 4345, while the local server is running.

## Changes

A short homepage paragraph distinguishes Publication research from Harness engineering guides, using native inline links. The existing headline, artwork, layout and four featured examples remain.

Six resource pages gain optional related Publication reading with a specific reason:

- Creative Operating System Audit: The Anti-Slop Marketing Stack.
- Task Map Designer: The Geometry of Intention.
- Lifecycle Experiment Planner: Distribution Alone Is Not a Moat.
- Agent Control Plane Review: The Agentic Commerce Readiness Stack.
- Advertising Signal Ownership Auditor: Who Owns the Pixel?
- Code Maintenance Plugin 0.2.0: The Code Agent’s Playbook, alongside its existing Harness guide.

Each connection records its review date and source. These six additions are detail-only. The plugin relationship stays pinned to the reviewed release. Registries, package manifests, readiness labels, release artifacts and usability evidence were not changed.

## Verification

`pnpm build` passes, including retained-release validation, Next lint/types and static rendering. `pnpm lint` passes. All 10 existing related-reading and family-navigation tests pass using installed Chrome (`PLAYWRIGHT_BROWSER_CHANNEL=chrome`); the older bundled Chromium crashed at startup and was not used for the successful run.

Manual Chrome checks cover all six resource pages at 320, 390 and 1440 pixels, correct destination links and keyboard focus without horizontal overflow. Homepages retain four featured examples in both themes at those widths. Existing browser tests also cover no-JavaScript navigation. All seven new article destinations across the sibling previews returned HTTP 200 with expected headings in Chrome.

Restart from `apps/web`: `pnpm start --hostname 127.0.0.1 --port 4345`. Preview artifacts and logs are outside source control under `/private/tmp`.

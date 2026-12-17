# @db-ux/agent-cli

## 6.8.0

No changes in this release.

## 6.7.0

No changes in this release.

## 6.6.0

No changes in this release.

## 6.5.0

No changes in this release.

## 6.4.1

No changes in this release.

## 6.4.0

No changes in this release.

## 6.3.2

No changes in this release.

## 6.3.1

No changes in this release.

## 6.3.0

No changes in this release.

## 6.2.1

No changes in this release.

## 6.2.0

No changes in this release.

## 6.1.1

No changes in this release.

## 6.1.0

No changes in this release.

## 6.0.1

No changes in this release.

## 6.0.0

### Major Changes

- refactor: rename `bin` executable from `agent-cli` to `db-ux-agent-cli` (e.g. `pnpm exec db-ux-agent-cli`) - [see commit f6e649d](https://github.com/db-ux-design-system/core-web/commit/f6e649d4c33b1610f59d2ab18c165b955c6c242d)
- refactor!: rename the migration API to the generation naming - [see commit d5ebb91](https://github.com/db-ux-design-system/core-web/commit/d5ebb912e6ca19816275ac335301d89159ca7624):

    - Renames the consumer-facing identifiers that used the old `v2` / `v3` shorthand tokens to the spelled-out generation naming (DB UX Design System – Generation 2 / Generation 3). **Breaking** for anyone referencing these by name:
        - MCP tool `scan_v2_migration` → `scan_generation_2_migration` (update `autoApprove` lists and any direct `callTool` invocations). The old `scan_v2_migration` name is **removed** in this major.
        - `migrate_component` prompt `source_context` documented values now spell out the generation, keeping the product prefix: `db-ui-v1` / `db-ui-v2` → `db-ui-generation-1` / `db-ui-generation-2` (DB UI's own generations) and `db-ux-v1` / `db-ux-v2` / `db-ux-v3` → `db-ux-generation-1` / `db-ux-generation-2` / `db-ux-generation-3`.
        - Exported handler `handleScanV2Migration` → `handleScanGeneration2Migration`.
        - Consumer power skill `migrate-to-v3` → `migrate-to-generation-3` (folder, `name`, and `power.yaml` reference). The skill's user-utterance triggers keep both the new "generation" phrasings and the legacy "v3" ones, so no invocation recall is lost.

## 5.7.1

No changes in this release.

## 5.7.0

No changes in this release.

## 5.6.2

No changes in this release.

## 5.6.1

No changes in this release.

## 5.6.0

No changes in this release.

## 5.5.0

### Patch Changes

- feat: add `scan_generation_2_migration` tool, deprecate `scan_v2_migration` - [see commit 0abe126](https://github.com/db-ux-design-system/core-web/commit/0abe1268a5a7aa836012b939ceffc0746141dbd1):

    - Adds `scan_generation_2_migration` as the canonical name for the migration scanner, aligning it with the DB UX Design System – Generation 2 / Generation 3 naming. The previous `scan_v2_migration` name is now **deprecated**: it still delegates to the same handler so existing MCP configurations keep working, but it is scheduled for removal in the next major release — prefer `scan_generation_2_migration` going forward. The consumer power bundle (`mcp.json` and the migration skill) out of `@db-ux/agent-cli` node package now references the new name.

## 5.4.0

No changes in this release.

## 5.3.0

_version bump_

## 5.2.1

_version bump_

## 5.2.0

_version bump_

## 5.1.6

_version bump_

## 5.1.5

_version bump_

## 5.1.4

_version bump_

## 5.1.3

### Patch Changes

- fix: remove invalid `@` org scope from `bin` entries in `package.json` - [see commit ff8de1f](https://github.com/db-ux-design-system/core-web/commit/ff8de1ffa813c0f92b9ee78c5920b1b81371c468)

## 5.1.2

_version bump_

## 5.1.1

_version bump_

## 5.1.0

_version bump_

## 5.0.4

_version bump_

## 5.0.3

_version bump_

## 5.0.2

_version bump_

## 5.0.1

_version bump_

## 5.0.0

_version bump_

## 4.14.0

_version bump_

## 4.13.0

_version bump_

## 4.12.1

_version bump_

## 4.12.0

_version bump_

## 4.11.1

_version bump_

## 4.11.0

_version bump_

## 4.10.2

_version bump_

## 4.10.1

_version bump_

## 4.10.0

_version bump_

## 4.9.1

_version bump_

## 4.9.0

_version bump_

## 4.8.0

_version bump_

## 4.7.3

_version bump_

## 4.7.2

_version bump_

## 4.7.1

_version bump_

## 4.7.0

_version bump_

## 4.6.1

_version bump_

## 4.6.0

_version bump_

## 4.5.4

_version bump_

## 4.5.3

### Patch Changes

- fix(agent-cli): add pnpm compatibility by following symlinks in `node_modules` - [see commit 28606fd](https://github.com/db-ux-design-system/core-web/commit/28606fdae48ca991cbe341c6a7ea5e0c420b3a46)

## 4.5.2

_version bump_

## 4.5.1

_version bump_

## 4.5.0

_version bump_

## 4.4.3

_version bump_

## 4.4.2

_version bump_

## 4.4.1

_version bump_

## 4.4.0

_version bump_

## 4.3.2

_version bump_

## 4.3.1

_version bump_

## 4.3.0

### Minor Changes

- _version bump_ (staying in sync with the Figma library) - [see commit 9e03702](https://github.com/db-ux-design-system/core-web/commit/9e0370266511fa99085ff837e430ad83f28856ec)

## 4.2.6

_version bump_

## 4.2.5

_version bump_

## 4.2.4

_version bump_

## 4.2.3

_version bump_

## 4.2.2

_version bump_

## 4.2.1

_version bump_

## 4.2.0

_version bump_

## 4.1.0

_version bump_

## 4.0.4

_version bump_

## 4.0.3

### Patch Changes

- chore: generate Amazon Q rule file with @db-ux/agent-cli - [see commit b61c8b1](https://github.com/db-ux-design-system/core-web/commit/b61c8b14992f5a5b3615c6bff74018d5682aa0cc)

## 4.0.2

### Patch Changes

- chore: update instructions files for better copilot outputs - [see commit e4bc905](https://github.com/db-ux-design-system/core-web/commit/e4bc90508479387371d816d5776f9f568aa5fb82):
    - fix: add some missing variables

## 4.0.1

_version bump_

## 4.0.0

_version bump_

## 3.1.20

_version bump_

## 3.1.19

_version bump_

## 3.1.18

### Patch Changes

- enabled [`@db-ux/agent-cli`](https://www.npmjs.com/package/@db-ux/agent-cli) for every package - [see commit 0233048](https://github.com/db-ux-design-system/core-web/commit/023304869e61f5a506dca66a22d69e5f3d70f4d0):
    - auto-generate/auto-update `.github/copilot-instructions.md`, to ensure GitHub Copilot uses DB UX Components for code generation

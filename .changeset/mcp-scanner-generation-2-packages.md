---
"@db-ux/mcp-server": minor
---

feat(MCP server): plan and scan Generation 2 migrations, add guides

- New tool `plan_migration`: reads `package.json`, asks for what it cannot detect (application type, framework, what the interface is built with, DB Theme, running app) and returns the workflow that fits the project.
- `scan_generation_2_migration` detects the actual Generation 2 packages (`@db-ui/core`, `@db-ui/base`, `@db-ui/elements` and the `*-elements` wrappers), their React and Vue wrappers (`<DbButton>`) and hyphenated icon names. `@db-ui/*-components` and `@db-ui/foundations` are reported as Generation 3 pre-releases, and Generation 3 `<db-*>` markup is no longer reported as Generation 2.
- `scan_generation_2_migration` also reports self-built controls and hard-coded colors, sizes and shadows, and ignores comments and asset files.
- New migration guides `review-migration` and `custom-component-migration`. `general-migration` and `component-migration` cover the DB Theme setup and more Generation 2 components.

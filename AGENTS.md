<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Interface rules

- **Disabled buttons show the crossed-out cursor.** When a button can't be clicked yet (for example `Solve` before the whole cube is painted), hovering over it must change the mouse to the crossed-out circle: `disabled:cursor-not-allowed`. Don't use `disabled:pointer-events-none`, because it hides the cursor change. A disabled button must not react to hover in any other way. shadcn components come with `disabled:pointer-events-none`, so fix this whenever you add or update one in `components/ui`.

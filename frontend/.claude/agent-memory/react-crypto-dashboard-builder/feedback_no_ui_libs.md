---
name: No external UI libraries
description: Hard constraint — no shadcn, MUI, Chakra, Ant Design, or any component library
type: feedback
---

Build all controls (inputs, tables, dropdowns, icons) from native HTML elements styled with Tailwind utility classes only.

**Why:** Project requirement — user explicitly forbids external UI libraries to keep the bundle minimal and styling fully under control.

**How to apply:** Every time a new UI element is needed, reach for Tailwind classes on a plain `<input>`, `<table>`, `<button>` etc. Never import from a component library. Inline SVGs are fine for icons.

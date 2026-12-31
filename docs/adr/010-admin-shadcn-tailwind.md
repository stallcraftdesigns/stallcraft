# Admin panel on shadcn/ui, with Tailwind limited to the admin

## Context

The admin used MUI. It needed the website's new look, and the public site uses plain CSS. Next.js keeps a
layout's stylesheet loaded after client-side navigation, so anything global in the admin's CSS would reach
public pages.

## Options

1. Import Tailwind normally. Its reset and class names (`.container`, `.hidden`) would leak.
2. Prefix every class (`tw:flex`). Safe, but noisy and unlike the shadcn documentation.
3. Compile every utility under the admin's root element, with a reset limited to it.

## Decision

Option 3. `app/admin/admin.css` nests `@tailwind utilities` inside `.sc-admin` and has its own small reset.
The shadcn components in `components/ui` portal into that root (`components/admin/portal.jsx`), not `<body>`.

The five content sections share one screen, `ContentManager`, described by `components/admin/content-types.js`.
They share behaviour but not looks: each names a layout in `content-layouts.jsx` suited to what it holds (slides,
gallery, articles, logos, quotes).
Enquiries are loaded once in `LeadsProvider`, so every count agrees.

## Trade-offs

- Components added with the shadcn command need `container={usePortalContainer()}` on their portal, or they
  appear unstyled.
- Utilities do not apply to the `.sc-admin` element itself; style that in `admin.css`.
- `postcss.config.mjs` names two plugins bundled inside Next.js, to keep the public CSS output unchanged. A
  major Next.js upgrade may move them, in which case the build fails with a clear error.

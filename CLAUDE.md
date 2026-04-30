# Front-end shared patterns

Conventions used across all Next.js + FluentUI v9 apps in this repo. Read this before touching any front-end project; per-project CLAUDE.md files only document deltas.

## Stack

- Next.js App Router (Turbopack). Routes named in English (`/terms`, `/about`), UI strings in the project's language.
- `@fluentui/react-components` v9 (Griffel CSS-in-JS, runtime).
- `@fluentui/react-icons`. Use `Regular` icons by default; `Filled` for the active state of nav items.
- `@fluentui/react-motion-components-preview` for animations.
- `next/font/local` for Segoe UI Variable. Local font folders must live **inside** the Next project root — symlink shared font dirs in (Turbopack rejects paths above the project root).

## Provider stack (required, in order)

```tsx
<ThemeModeContext.Provider>
  <StylesRegistry>          {/* Griffel SSR — kills FOUC */}
    <FluentProvider theme={resolvedTheme}>
      {children}
```

- **StylesRegistry**: `createDOMRenderer()` + `RendererProvider` + `SSRProvider`, flushed via `useServerInsertedHTML(() => renderToStyleElements(renderer))`. Without this, RSC pages flash unstyled.
- **Theme mode**: `'system' | 'light' | 'dark'`, persisted to `localStorage["theme-mode"]`. Resolved `isDark = mode === 'dark' || (mode === 'system' && systemDark)`. Watch the system preference with `useSyncExternalStore` (initial render returns the resolved value — no `useEffect` light flash).
- **Theme override**: clone `webLightTheme`/`webDarkTheme` and set `fontFamilyBase`/`fontFamilyNumeric` to the project font stack.

## Typography

- Body uses Segoe UI Variable **Text** via Fluent's `fontFamilyBase`.
- Headings use Segoe UI Variable **Display**. Apply with a global rule on `h1–h6` and `!important` — Fluent's `Title*`/`Subtitle*` components render semantic headings, but their Griffel-generated class wins specificity over plain element selectors without `!important`.
- Captions use Segoe UI Variable **Small** if loaded.
- Load Segoe variants via three `localFont` instances exposing `--font-segoe-display`, `--font-segoe-text`, `--font-segoe-small`. **Paths in `localFont({src})` must be string literals** — `next/font` does static analysis and rejects template literals.

## Styling rules

- Use `makeStyles` + `tokens` from `@fluentui/react-components` for all custom styling. No Tailwind, no CSS modules.
- Combine Griffel classes with `mergeClasses`. **Never** concatenate them with `` `${a} ${b}` `` — Fluent throws "passed string contains multiple identifiers of atomic classes".
- Use Fluent tokens for colors, spacing, radii, shadows, durations, and easings. Hard-coded values only when the token system genuinely doesn't have it.
- Prefer `colorNeutralBackground1/2/3` for surface elevation. Body/rail use `Background2` (gray); main content is `Background1` (white) with `shadow8`.

## App shell pattern

Header + left rail + content panel.

- **Header**: `colorNeutralBackground2`, no border-bottom (blends into body). Subtle `Button`s with `Tooltip relationship="label"`. Brand text wrapped in `next/link` to `/`. Header is shared across all modules — it lives inside `AppShell`.
- **Rail**: 68px wide, `colorNeutralBackground2`, items full-width with `padding`, label below icon. Active item: stronger color + `fontWeightSemibold` + 3px pill positioned at `left: calc(${tokens.spacingHorizontalXS} * -1)` so the pill sits in the rail's left padding strip and doesn't crowd the label. Each `RailItem` declares both `iconRegular` and `iconFilled`; the filled variant renders for the active item. Labels are single-line with `text-overflow: ellipsis` (requires `min-width: 0` on the item) and wrapped in a `Tooltip relationship="label" positioning="after" withArrow` so the full label appears on hover and serves as the accessible name.
- **Content `<main>`**: `colorNeutralBackground1`, `shadow8`, `borderTopLeftRadius`, `position: relative; z-index: 1` so its left-edge shadow paints **over** the rail (without the z-index the rail covers it).
- **Responsive rail**: hide ≤768px and animate with `SlideSnappy` from preview (`outX="-100%"`, `animateOpacity`, `duration={120}`, `unmountOnExit`). Drive visibility from a `useSyncExternalStore`-style `matchMedia` hook so it reacts live to resizes.
- **Settings drawer**: `OverlayDrawer position="end"` with `DrawerHeader`/`DrawerHeaderTitle` (dismiss action), `DrawerBody`, `DrawerFooter`. Form fields use draft state committed only on Save; Cancel/close revert.
- **Help/menu**: nested `Menu` inside `MenuList` with `openOnHover hoverDelay={100}` (default 500 ms feels sluggish). Use `MenuDivider` between groups.

### Module layout pattern

Multi-module apps split the rail per module while sharing the header.

- **Root `app/layout.tsx`** renders only `<html>`, fonts, and `<Providers>{children}</Providers>`. It does **not** mount `AppShell`.
- **Each module owns its own layout** that wraps children with `<AppShell railItems={...}>`. Module layouts must be `"use client"` because instantiating `@fluentui/react-icons` JSX at module scope triggers `createContext` during evaluation.
- **`AppShell({ railItems })`** accepts:
  ```ts
  type RailItem = {
    href: string;
    label: string;
    iconRegular: React.ReactNode;
    iconFilled: React.ReactNode;
    matchPrefix?: boolean;     // active when pathname starts with href + "/"
  };
  ```
  Active state is derived from `usePathname()`. Use `matchPrefix: true` when the rail item points at a folder that may redirect or contain sub-routes (e.g. `/directory/contact` with internal tabs).
- **Route groups** (`(portal)/`, etc.) keep public URLs unchanged while letting one set of pages share a module layout.
- **Sub-views via `TabList`**: when a rail item splits into tabbed sub-views with their own routes, build a contact-style sub-layout that renders Title2 + description + `TabList` + `{children}`. Derive `selectedValue` from `usePathname` and `router.push(value)` on `onTabSelect` so the URL stays the source of truth. Re-key the entrance `<Slide>` on the active value to replay the title animation on tab switch.

## Tabular data pattern (DataGrid)

For list views with toolbar + grid + pagination, build a single shared component with this shape:

- **Toolbar**: `Input` (search, `SearchRegular` `contentBefore`, dismiss button as `contentAfter` when non-empty) on the left; `Filtros` and `Columnas` buttons grouped in a single flex container with `marginInlineStart: auto` on the right (a standalone `flex: 1` spacer separates them when the row wraps — the group keeps them together as one block). The `Columnas` button opens a `Menu` of `MenuItemCheckbox` items keyed by column id, controlling visible columns through `checkedValues`/`onCheckedValueChange`.
- **Grid**: Fluent v9 `DataGrid` with `sortable`, `resizableColumns`, `focusMode="composite"`, plus `columnSizingOptions` derived from per-column `defaultWidth`/`minWidth`. Wrap in a horizontally-scrollable container so wide column sets degrade cleanly.
- **Headers**: `DataGridHeaderCell` ships `fontWeightRegular`; override with `fontWeightSemibold`. Set `min-width: 0` on the cell and the inner label span, then apply `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` to the label so resized columns clip with `…` instead of wrapping.
- **Body cells**: same `min-width: 0` + ellipsis pattern via an inner `<span>` wrapper. Without `min-width: 0` flex children refuse to shrink below their content and ellipsis silently fails.
- **Sort**: `<DataGrid sortable>` alone is **not** enough — a column only becomes sortable when its `TableColumnDefinition` has a `compare(a, b)` function. Default to `localeCompare(..., { numeric: true, sensitivity: "base" })` so identifier strings like extension numbers sort numerically.
- **Status / availability cells**: use `PresenceBadge` for state indicators (`available`, `blocked`, `away`, `busy`, `unknown`) with the label text next to the dot. For schedule-style fields, render time as plain text wrapped in a `Tooltip` that lists the days; pair the renderer with a `text(value)` helper so the column accessor still returns a search/sort-friendly string.
- **Pagination footer**: split layout — page-size selector on one corner, page navigation on the other, anchored with `justify-content: space-between`. Render whenever `filtered.length > 0` (disable Anterior/Siguiente at boundaries) so users can change page size even on a single-page result. Reset `page` to 1 whenever search query or page size changes. Both halves use `flex-wrap: wrap` + `rowGap` so items inside each group reflow on narrow widths instead of overflowing.
- **Pagination is a sibling of the grid wrap, not a child**: `gridWrap` carries `overflow-x: auto` so wide column sets scroll horizontally — putting pagination inside it makes the controls scroll with the table. Keep pagination + empty-state outside `gridWrap`. `Fade` only accepts a single child, so wrap them all in one container.
- **Entrance**: wrap the grid container in `<Fade appear visible animateOpacity>` so it fades in once on mount; subsequent search/sort/page changes don't re-animate because the component stays mounted.

## Cards / grid pattern

- Custom card (do not use `Card` if you need full chrome control — `CardHeader` adds padding that fights custom layouts).
- Container: `borderRadius: borderRadiusLarge`, `shadow8`, `:hover { boxShadow: shadow16 }`, `overflow: hidden`.
- Layout: tinted icon banner on top (solid `colorNeutralBackground3`, ~150px tall, icon centered ~56px), then body with title (`fontSizeBase300`, `fontWeightSemibold`) and description (`fontSizeBase200`, `colorNeutralForeground3`).
- Disabled/"in development" cards: `opacity: 0.55`, no link wrap, `aria-disabled`. Status `Tag size="small" appearance="brand"` absolutely positioned in the banner.
- Grid: `repeat(3, 1fr)` → `repeat(2, 1fr)` ≤1024px → `1fr` ≤768px.
- Stagger entrance via `<Fade appear visible delay={index * 60}>` from preview.

## Routes / metadata

- `/` is the home dashboard.
- Sub-pages live at short English paths (`/terms`, `/about`, `/directory/contact/extensions`, …). UI titles stay in the project language.
- Group sibling pages that share a module layout under a route group like `(portal)/` so their URLs stay flat.
- For folders that should land on a default child, render a server component whose body is `redirect("/path/to/default")` from `next/navigation`.
- Root layout sets `metadata.title = { default, template: "%s · App Name" }`. Each page exports `metadata = { title: "..." }` and Next composes them.

## Motion

- Page title entrance: `<Slide appear visible animateOpacity outY="20px">` around the page `Title2`.
- Card grid entrance: per-card `<Fade>` with incremental `delay` (stagger).
- Drawer/menu transitions are built into Fluent — don't reinvent.

## Repo conventions

- **Single root `.gitignore`**: this repo intentionally keeps **one** `.gitignore` at the repo root. Project-specific build/dependency entries are anchored with the project path (e.g. `/web/node_modules/`, `/web/.next/`); when a new project lands, add a new section instead of creating a per-project `.gitignore`. The bottom of the file keeps unanchored OS/editor patterns that apply repo-wide — `.DS_Store`, `Thumbs.db`, `.idea/`, `.vs/`, `.vscode/*` (with the `settings/extensions/launch/tasks.json` allowlist), `*.swp`/`*.swo`/`*~`. Editor folders go in the whole-repo block, **not** under a project section.

## Pitfalls

- Concatenating Griffel classes with strings → use `mergeClasses`.
- `next/font/local` template literal paths → static analysis fails. Use string literals.
- `next/font/local` paths above the project root → Turbopack "leaves filesystem root". Symlink the shared dir into the project.
- Heading font override without `!important` → Fluent's class wins.
- `useEffect`-only theme detection → light flash for dark-mode users. Use `useSyncExternalStore`.
- Missing viewport meta → mobile breakpoints never trigger. Export `viewport` from root layout.
- Rail sitting above the content panel → main shadow hidden. Set `z-index: 1` on the panel.
- **Negating Fluent tokens**: tokens are `var(--…)` custom properties; writing `` left: `-${tokens.spacingHorizontalXS}` `` produces `-var(...)` which is invalid CSS, so the browser silently drops the rule. Use `` `calc(${tokens.spacingHorizontalXS} * -1)` ``.
- **Icons in non-`"use client"` files**: `@fluentui/react-icons` components call `createContext` at module evaluation. A module layout that instantiates icon JSX (e.g. building a `RailItem[]`) must include the `"use client"` directive, or Next throws "createContext only works in Client Components".
- **Stale `.next` after moving the project**: Turbopack panics with "Next.js package not found" when build artifacts reference the old project location. Delete `.next/` and restart `next dev`.
- **DataGrid ellipsis silently fails**: cells are flex children with `min-width: auto` by default, so they refuse to shrink below content. Apply `min-width: 0` to the cell and the inner span before `text-overflow: ellipsis` will clip.
- **DataGrid sort doesn't activate**: `<DataGrid sortable>` only enables the click handler/visual; per-column sortability requires a `compare` function on its `TableColumnDefinition`.
- **Route after restructure imports break silently**: when moving a file deeper (e.g. into a route group), every relative import (`../components/X`) needs an extra `..`. Grep before assuming the move was clean.
- **`TagGroup` collapses, doesn't wrap**: Fluent v9's `TagGroup` is wrapped in `Overflow` — extra tags hide into a "+N" indicator instead of wrapping to a new line. For a wrapping editable tag list, use a flex-wrap container with plain `<Tag dismissible>` children and attach the remove handler via the `dismissIcon` slot's `onClick` (no `TagGroup` context needed). Cap each tag with `maxWidth` + ellipsis on the `primaryText` slot + a `Tooltip` for the full value.
- **`Intl.DateTimeFormat("es-MX", { month: "long" })` SSR mismatch**: Node ICU emits `"29 de abril de 2026 a las 09:12"`; browser ICU emits `"29 de abril de 2026, 09:12"`. Hydration error. Build long Spanish dates manually against a hard-coded month array (`getDate()`/`getMonth()`/etc.). Short numeric formats (`dd/mm/yyyy`, `HH:mm`) are safe.
- **Flex-column scroll container drops `padding-bottom`**: Chromium bug — a `display: flex; flex-direction: column; overflow: auto` container does not include its own `padding-bottom` in `scrollHeight`, so the last child sits flush against the bottom edge with no breathing room (and wrapped content can be clipped). Move the padding/flex onto an inner wrapper; keep only `overflow-y: auto` (and the divider) on the scroll container.
- **`Fade`/motion components require a single child**: when a tree previously inside `Fade` is split (e.g. moving pagination out of a horizontally-scrolled `gridWrap` to the same level), wrap the new siblings in one container before passing them to `Fade`.

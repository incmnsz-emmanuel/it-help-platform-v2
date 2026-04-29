# FluentUI v9 (React) — Design Context

> Curated design-context for AI coding agents building Microsoft-style products
> (Teams, Outlook, M365 Admin portals, internal Microsoft-aligned tools) with
> `@fluentui/react-components` v9. This is not an exhaustive prop reference;
> it is the *mental model*, conventions, and component inventory you need to
> make correct framework choices.

---

## How to use this doc

- **Read top-to-bottom once.** The Concepts, Theme, and Griffel sections
  inform every later decision. Do not skim them.
- **Use the inventories as a router.** Sections 4 (Components),
  5 (Compat), 6 (Preview), and 11 (Charts) are tables you scan first when
  asked to "build a thing." Pick the closest stable component before reaching
  for compat or preview packages.
- **Stability ladder.** Always prefer in this order:
  1. Stable component from `@fluentui/react-components`.
  2. A stable component composed of slots/children, customized via Griffel
     overrides, before reaching for compat.
  3. `@fluentui/react-*-compat` only when migrating from v8 / v0 and no
     stable v9 equivalent exists yet (e.g. DatePicker, TimePicker,
     ColorPicker, Calendar).
  4. `@fluentui/react-*-preview` only when no other option exists; treat the
     API as unstable across minor versions.
- **Tokens, not literals.** Never hard-code colors, font sizes, spacing,
  shadows, or radii. Always reference `tokens.*` from `@fluentui/react-components`
  inside `makeStyles`.
- **One `FluentProvider` at the root.** Nest a second one only to switch
  theme/direction/density for a subtree.
- **Slots are the customization surface.** Composition is via the slot API,
  not deep DOM hacking.

---

## 1. Install & setup

```bash
npm install @fluentui/react-components @fluentui/react-icons
```

Root mount:

```tsx
import {
  FluentProvider,
  webLightTheme,
  webDarkTheme,
} from "@fluentui/react-components";

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <FluentProvider theme={webLightTheme}>
      {children}
    </FluentProvider>
  );
}
```

Available shipped themes:

- `webLightTheme`, `webDarkTheme`, `webHighContrastTheme`
- `teamsLightTheme`, `teamsDarkTheme`, `teamsHighContrastTheme`
- Brand-specific: `teamsLightTheme` is the canonical choice for Teams-style
  products; `webLightTheme` is the safe default for web/admin.

`FluentProvider` props worth knowing:

- `theme` — a `Theme` object (token map). Swap this to change the brand.
- `dir="ltr" | "rtl"` — direction. RTL is fully supported; do not set HTML
  `dir` manually, let FluentProvider drive it.
- `targetDocument` — for portals/iframes/popups in different documents.
- `applyStylesToPortals` — keep `true` (default) so popovers/menus inherit
  theme.

---

## 2. Griffel — the styling model

Griffel (`@griffel/react`) is FluentUI v9's atomic CSS-in-JS engine.
Re-exported from `@fluentui/react-components`. **All styling work goes through
Griffel.** No `styled-components`, no inline `style={}` for anything that
varies, no global CSS for component visuals.

### `makeStyles` — primary API

Call once at module scope; returns a hook. The hook returns a map of
class names.

```tsx
import { makeStyles, mergeClasses, tokens } from "@fluentui/react-components";

const useStyles = makeStyles({
  root: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    padding: tokens.spacingVerticalM,
    backgroundColor: tokens.colorNeutralBackground1,
    color: tokens.colorNeutralForeground1,
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: tokens.shadow8,
  },
  emphasized: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
  },
});

function Card({ emphasized }: { emphasized?: boolean }) {
  const styles = useStyles();
  return (
    <div className={mergeClasses(styles.root, emphasized && styles.emphasized)} />
  );
}
```

Rules:

- **Object styles only.** No template literals, no nesting via `&` except for
  pseudo selectors and at-rules — Griffel statically extracts.
- **Shorthand-aware.** Use longhand for properties that browsers treat as
  shorthand (e.g. `paddingTop` + `paddingRight`...). The `shorthands` helper
  used to be required; in current versions just author longhand.
- **Selectors:** pseudo (`":hover"`), at-rules (`"@media (...)"`), and
  attribute/parent selectors are supported as keys.

### `mergeClasses` — class composition

The only correct way to combine Griffel class names. Falsy values are
ignored. Order matters: later classes win.

### `makeResetStyles` — reset/base layer

For "always-applied" base styles on a primitive. Emits a single class instead
of atomic ones. Use when authoring a new low-level component, not for app-level
work.

```tsx
import { makeResetStyles } from "@fluentui/react-components";

const useBase = makeResetStyles({
  display: "inline-flex",
  fontFamily: tokens.fontFamilyBase,
  outlineStyle: "none",
});
```

### `makeStaticStyles` — global rules

For global `@font-face`, `body` resets, third-party CSS shims. Avoid for
component styling.

### Gotchas

- Griffel is **SSR-safe** but requires a `RendererProvider` only for advanced
  multi-window scenarios; default setup with `FluentProvider` is enough for
  Next.js / Remix.
- Class extraction is static — do not build style objects dynamically inside
  the render. Branch via `mergeClasses(a, cond && b)`.
- Tokens are CSS variables under the hood; you can read them in DevTools as
  `--colorNeutralBackground1` etc.

---

## 3. Concepts

### 3.1 Design philosophy

FluentUI v9 is the convergence layer of Microsoft's design language across
Teams, Office, Windows, and Azure. Goals:

- **Token-driven theming** so a single component tree skins to Teams,
  Outlook, M365 Admin, or partner apps.
- **Composability via slots** rather than dozens of boolean props.
- **Performance:** atomic CSS, tree-shakable per-component packages, and
  partitioned components.
- **Accessibility by default:** every component ships keyboard, focus, and
  ARIA wiring; you customize, you don't re-implement.
- **SSR-first.**

### 3.2 Slots & customization model

Every non-trivial component exposes named **slots**. A slot is a render
target you can:

1. Pass props to (`icon={{ className: styles.icon }}`).
2. Replace with a different intrinsic element (`as="a"`).
3. Replace entirely with a custom render.

Two slot syntaxes — both supported on the same prop:

```tsx
// Shorthand: props for the default slot element
<Button icon={{ className: styles.icon, "aria-hidden": true }}>Save</Button>

// JSX: provide a fully custom element
<Button icon={<MyCustomIcon />}>Save</Button>
```

A `root` slot is implicit on most components and is what you target for
outer layout (`<Button className=... />`).

`as` prop changes the rendered tag while preserving behavior:

```tsx
<Button as="a" href="/foo">Open</Button>
```

### 3.3 Partitioned components

Components are published as separate packages (`react-button`,
`react-menu`, etc.) and re-exported from `@fluentui/react-components`. The
umbrella package is tree-shakable, so importing one component pulls only its
graph. You can also import directly from a partitioned package to pin a
single component to a specific version — useful when one team ships ahead.

### 3.4 SSR

- All components are SSR-safe.
- `useId` from `@fluentui/react-components` is the SSR-stable ID hook —
  never use `Math.random()` or `Date.now()` for IDs.
- Portals (Dialog, Popover, Menu, Tooltip, Toast) defer DOM creation to the
  client; markup is consistent.
- Provide `targetDocument` to `FluentProvider` only in non-default windows
  (popups, iframes).

### 3.5 RTL

- Set `dir="rtl"` on `FluentProvider`. Tokens like `spacingHorizontalM`
  resolve correctly; logical properties (`paddingInlineStart`,
  `marginInlineEnd`) are preferred in custom Griffel styles.
- Mirror icons that imply direction (back/forward) only via the
  `react-icons` mirroring helpers; most icons should not flip.

### 3.6 Accessibility

- Every interactive component is keyboard navigable; focus rings are part of
  the theme via `react-tabster`.
- `useArrowNavigationGroup`, `useFocusableGroup`, `useFocusFinders` from
  `@fluentui/react-components` let you compose your own keyboard widgets
  with the same focus model.
- High-contrast theme variants exist for every shipped theme.
- Don't disable `aria-*` props that components apply by default; override
  via slots if you need to.

### 3.7 Migration

- `@fluentui/react-migration-v8-v9` — codemods + side-by-side adapters for
  v8 → v9.
- `@fluentui/react-migration-v0-v9` — same, for v0 (the older Northstar /
  Teams) → v9.
- `@fluentui/react-portal-compat` — wraps v8 layered portals so v8 dialogs
  inside a v9 tree still theme correctly during migration.
- General order: wrap app in `FluentProvider`, then replace components
  leaf-up using compat where v9 stable is missing.

---

## 4. Theme & design tokens

`tokens` is the single import you need. All values are CSS variables behind
the scenes; runtime override happens by changing the `theme` prop on
`FluentProvider`.

### 4.1 Color tokens

Color tokens are **semantic**, not raw. Pick by role, not by hue.

Background ramp (most common):

- `colorNeutralBackground1` — page/canvas (lightest in light theme).
- `colorNeutralBackground2` — subtle surface.
- `colorNeutralBackground3` — recessed/inset surfaces.
- `colorNeutralBackground4`, `5`, `6` — progressively deeper.
- `colorNeutralBackgroundDisabled`, `colorNeutralBackgroundInverted`.

Foreground ramp:

- `colorNeutralForeground1` — primary text.
- `colorNeutralForeground2` — secondary text.
- `colorNeutralForeground3` — tertiary/placeholder.
- `colorNeutralForeground4`, `colorNeutralForegroundDisabled`,
  `colorNeutralForegroundOnBrand`.

Brand ramp:

- `colorBrandBackground`, `colorBrandBackground2`, `colorBrandBackgroundHover`,
  `colorBrandBackgroundPressed`, `colorBrandBackgroundSelected`.
- `colorBrandForeground1`, `colorBrandForeground2`, `colorBrandForegroundLink`,
  `colorBrandForegroundLinkHover`.
- `colorBrandStroke1`, `colorBrandStroke2`.

Status palettes (each follows the Background / Foreground / Stroke pattern):

- Success: `colorPaletteGreen*`
- Warning: `colorPaletteYellow*`, `colorPaletteDarkOrange*`
- Danger / error: `colorPaletteRed*`
- Info: `colorPaletteBlue*`
- Plus dozens of accent palettes (Berry, Cranberry, Forest, Gold, Lavender,
  Magenta, Marigold, Mink, Navy, Peach, Pumpkin, Seafoam, Steel, Teal, etc.)
  used primarily by `Avatar`, `Persona`, and chart series.

Stroke (border) ramp:

- `colorNeutralStroke1` — default 1px borders.
- `colorNeutralStroke2`, `colorNeutralStroke3`, `colorNeutralStrokeAccessible`.
- `colorTransparentStroke`, `colorTransparentStrokeInteractive`.

### 4.2 Typography tokens

Two axes: **size step** and **weight/line-height grouping**.

Sizes (px):

- `fontSizeBase100` 10, `fontSizeBase200` 12, `fontSizeBase300` 14
  (default body), `fontSizeBase400` 16, `fontSizeBase500` 20,
  `fontSizeBase600` 24.
- `fontSizeHero700` 28, `fontSizeHero800` 32, `fontSizeHero900` 40,
  `fontSizeHero1000` 68.

Line heights pair to the same step (`lineHeightBase300`, etc.).

Weights:

- `fontWeightRegular` 400, `fontWeightMedium` 500, `fontWeightSemibold` 600,
  `fontWeightBold` 700.

Families:

- `fontFamilyBase` — Segoe UI on Windows, system fallback elsewhere.
- `fontFamilyMonospace`, `fontFamilyNumeric`.

Prefer the `Text` typography component (`<Title1>`, `<Body1>`, `<Caption1>`,
etc. — see Components inventory) over hand-rolling these; they apply size,
line-height, and weight as a set.

### 4.3 Spacing tokens

Two axes: horizontal vs vertical (so RTL/locale tweaks can diverge).
Step scale: `None` (0), `XXS` (2), `XS` (4), `SNudge` (6), `S` (8),
`MNudge` (10), `M` (12), `L` (16), `XL` (20), `XXL` (24), `XXXL` (32).

- `spacingHorizontal{Step}`
- `spacingVertical{Step}`

Use `gap` and logical `padding{Inline,Block}` properties when authoring;
they pair naturally with these tokens.

### 4.4 Border-radius tokens

- `borderRadiusNone` 0
- `borderRadiusSmall` 2
- `borderRadiusMedium` 4 (default for most controls)
- `borderRadiusLarge` 6
- `borderRadiusXLarge` 8
- `borderRadiusCircular` 10000 (pill / circle)

### 4.5 Shadow tokens

Two flavors: ambient (everyday surfaces) and brand (emphasized affordances).

- `shadow2`, `shadow4`, `shadow8`, `shadow16`, `shadow28`, `shadow64`.
- `shadow*Brand` variants for branded surfaces (selected nav, brand callouts).
- Higher number = more elevation. `shadow16` ~ menu/popover, `shadow28` ~
  dialog, `shadow64` ~ teaching popover / spotlight.

### 4.6 Stroke widths

- `strokeWidthThin` 1, `strokeWidthThick` 2, `strokeWidthThicker` 3,
  `strokeWidthThickest` 4. Used on focus rings, dividers, selection borders.

### 4.7 Duration & curve tokens (motion)

- Durations: `durationUltraFast` 50ms, `durationFaster` 100ms,
  `durationFast` 150ms, `durationNormal` 200ms, `durationGentle` 250ms,
  `durationSlow` 300ms, `durationSlower` 400ms, `durationUltraSlow` 500ms.
- Curves: `curveAccelerateMax`, `curveAccelerateMid`, `curveAccelerateMin`,
  `curveDecelerateMax`, `curveDecelerateMid`, `curveDecelerateMin`,
  `curveEasyEase`, `curveEasyEaseMax`, `curveLinear`.

### 4.8 Theme building

```tsx
import { createLightTheme, BrandVariants } from "@fluentui/react-components";

const myBrand: BrandVariants = {
  10: "#020305",
  20: "#111723",
  // ...
  160: "#EBF3FC",
};
const theme = createLightTheme(myBrand);
```

Use `createLightTheme`, `createDarkTheme`, `createHighContrastTheme`. Brand
ramps are 16 stops (10 → 160). Only override the ramp; do not patch the
final token map by hand.

---

## 5. Components — stable inventory

All from `@fluentui/react-components`. One-liner per component; pick the
right one before reading prop docs.

### 5.1 Inputs / form

| Component | Purpose |
| --- | --- |
| `Input` | Single-line text field, with `contentBefore`/`contentAfter` slots for inline icons/buttons. |
| `Textarea` | Multi-line text input, auto-resize via `resize` prop. |
| `Checkbox` | Boolean or indeterminate. Supports labels via children. |
| `Radio`, `RadioGroup` | Mutually exclusive choice. Always wrap in `RadioGroup`. |
| `Switch` | Boolean toggle for immediate-effect settings. |
| `Slider` | Numeric range, single thumb. |
| `SpinButton` | Numeric stepper input. |
| `Combobox` | Text input with filtering + dropdown of options. |
| `Dropdown` | Like Combobox but no free-text entry. |
| `Select` | Native `<select>` styled to theme; use when SSR/native semantics matter. |
| `Field` | Wraps any input with label, hint, validation message, and required mark. Always reach for this around any input in a form. |
| `Label` | Standalone label primitive when you can't use `Field`. |
| `InfoLabel` | Label with an info popover icon. |
| `Rating`, `RatingDisplay`, `RatingItem` | Star rating input/display. |

### 5.2 Buttons & actions

| Component | Purpose |
| --- | --- |
| `Button` | Primary action affordance. `appearance`: `secondary` (default), `primary`, `outline`, `subtle`, `transparent`. |
| `CompoundButton` | Two-line button (title + sub-text). |
| `MenuButton` | Button that opens a `Menu`. |
| `SplitButton` | Primary action + dropdown of related actions. |
| `ToggleButton` | Boolean-state button (use for icon toggles, not for form data — use `Switch` for that). |
| `Link` | Navigation primitive. `as="button"` for action-style links; otherwise renders `<a>`. |

### 5.3 Surfaces & containers

| Component | Purpose |
| --- | --- |
| `Card`, `CardHeader`, `CardPreview`, `CardFooter` | Container surface for grouped content; supports selectable + interactive variants. |
| `Divider` | Horizontal or vertical separator with optional inset label. |
| `Accordion`, `AccordionItem`, `AccordionHeader`, `AccordionPanel` | Vertically stacked, expand/collapse sections. |
| `Skeleton`, `SkeletonItem` | Loading placeholder shapes. |

### 5.4 Navigation

| Component | Purpose |
| --- | --- |
| `TabList`, `Tab` | Horizontal/vertical tab selector. |
| `Breadcrumb`, `BreadcrumbItem`, `BreadcrumbDivider`, `BreadcrumbButton` | Path-style navigation. |
| `Nav`, `NavCategory`, `NavItem`, `NavSubItem`, `NavSectionHeader`, `NavDrawer`, `NavDrawerHeader`, `NavDrawerBody`, `NavDrawerFooter` | Vertical app navigation (Outlook/Admin pattern). |
| `Drawer`, `DrawerHeader`, `DrawerBody`, `DrawerFooter` | Side panel; modal or inline. |
| `Toolbar`, `ToolbarButton`, `ToolbarToggleButton`, `ToolbarDivider`, `ToolbarGroup`, `ToolbarRadioButton`, `ToolbarRadioGroup` | Action bar pattern. |
| `Carousel` and friends | Horizontal pageable content. |

### 5.5 Overlays & flyouts

| Component | Purpose |
| --- | --- |
| `Dialog`, `DialogTrigger`, `DialogSurface`, `DialogTitle`, `DialogBody`, `DialogContent`, `DialogActions` | Modal dialogs. `modalType="modal" \| "non-modal" \| "alert"`. |
| `Popover`, `PopoverTrigger`, `PopoverSurface` | Anchored, dismissible flyout for richer content than a tooltip. |
| `Tooltip` | Hover/focus disclosure; **text only**. Wrap one focusable child. |
| `Menu`, `MenuTrigger`, `MenuPopover`, `MenuList`, `MenuItem`, `MenuItemCheckbox`, `MenuItemRadio`, `MenuItemLink`, `MenuGroup`, `MenuGroupHeader`, `MenuDivider`, `MenuSplitGroup` | Action menus + checkable/radio item variants. |
| `Toast`, `Toaster`, `useToastController` | Transient notifications. Mount one `<Toaster />` near the root, drive via the hook. |
| `Portal` | Render into another DOM node, themed via FluentProvider. |

### 5.6 Feedback / status

| Component | Purpose |
| --- | --- |
| `Spinner` | Indeterminate progress, with optional label. |
| `ProgressBar` | Determinate or indeterminate horizontal progress. |
| `Badge`, `CounterBadge`, `PresenceBadge` | Numeric / status / presence indicators. |
| `MessageBar`, `MessageBarTitle`, `MessageBarBody`, `MessageBarActions`, `MessageBarGroup` | Inline status messages (info/success/warning/error). |

### 5.7 Data display

| Component | Purpose |
| --- | --- |
| `Avatar`, `AvatarGroup`, `AvatarGroupItem`, `AvatarGroupPopover` | User/entity avatar with presence + initials fallback. |
| `Persona` | Avatar + name + secondary text, optionally tertiary/quaternary. |
| `Image` | Themed image with shape/fit/bordered variants. |
| `Text`, `Title1`, `Title2`, `Title3`, `LargeTitle`, `Display`, `Subtitle1`, `Subtitle2`, `Body1`, `Body1Strong`, `Body1Stronger`, `Body2`, `Caption1`, `Caption1Strong`, `Caption1Stronger`, `Caption2`, `Caption2Strong` | Typography components — pick by role; do not author font sizes by hand. |
| `Table`, `TableHeader`, `TableHeaderCell`, `TableBody`, `TableRow`, `TableCell`, `TableCellLayout`, `TableCellActions`, `TableSelectionCell` | Static / lightly-interactive tabular data. |
| `DataGrid`, `DataGridHeader`, `DataGridHeaderCell`, `DataGridBody`, `DataGridRow`, `DataGridCell`, `DataGridSelectionCell` | Sort/select/resize-aware grid built on `Table`. Use `useTableFeatures` + `useTableSort` / `useTableSelection` hooks. |
| `Tree`, `TreeItem`, `TreeItemLayout`, `TreeItemPersonaLayout`, `FlatTree` | Hierarchical disclosure (file tree, nav tree). `FlatTree` for virtualization-friendly use. |
| `List`, `ListItem` | Selectable virtual-friendly list primitive. |

### 5.8 Layout / structural

| Component | Purpose |
| --- | --- |
| `FluentProvider` | Theme + direction + density root. |
| `Portal` | DOM portal wrapper. |
| `Overflow`, `OverflowItem`, `OverflowDivider` | Responsive overflow container; auto-hides items that don't fit and exposes a menu hook. |

### 5.9 Hooks bundled with components

- `useFocusableGroup` — make a tabbable group act as a roving widget.
- `useArrowNavigationGroup` — arrow-key roving focus over children.
- `useModalAttributes` — wire dialog focus traps manually.
- `useRestoreFocusSource` / `useRestoreFocusTarget` — symmetric focus
  restoration around overlays.
- `useFocusFinders` — programmatic next/previous focusable lookup.
- `useId` — SSR-safe ID.
- `useToastController`, `useDataGridState`, `useTableSelection`,
  `useTableSort`, `useTableColumnSizing_unstable` — feature hooks for
  matching components.

---

## 6. Compat components

Packages named `@fluentui/react-*-compat`. They wrap older Fabric (v8)
components but **theme via FluentProvider tokens**, so they look right next
to v9 components. Use only when no stable v9 equivalent exists.

| Package | Component(s) | When to use |
| --- | --- | --- |
| `@fluentui/react-datepicker-compat` | `DatePicker` | Date input — v9 has no native date picker yet. |
| `@fluentui/react-timepicker-compat` | `TimePicker` | Time input. |
| `@fluentui/react-calendar-compat` | `Calendar` | Standalone month calendar. |
| `@fluentui/react-colorpicker-compat` | `ColorPicker`, `ColorSlider`, `ColorRectangle` | Color selection. |
| `@fluentui/react-portal-compat` | `PortalCompatProvider` | Wrap a v8/v9 hybrid app so v8 layered portals theme correctly during migration. |
| `@fluentui/react-icons-compat` | Icon adapters | Bridge v8 icon usage; prefer migrating to `@fluentui/react-icons`. |

Gotchas:

- Compat components have v8 prop shapes (e.g. `onSelectDate`), not v9 slots.
- Don't mix-and-match a compat picker with a v9 `Field` blindly — wrap
  carefully and pass `id`/`aria-describedby` manually.

---

## 7. Preview components

Packages named `@fluentui/react-*-preview`. Stable enough to ship behind a
feature flag; **API can break in any minor**. Pin versions and read the
package CHANGELOG before upgrading.

| Package | Component(s) | Notes |
| --- | --- | --- |
| `@fluentui/react-tags` | `Tag`, `InteractionTag`, `TagGroup` | Chip/tag display + dismissible/selectable variants. Often promoted to stable in newer releases — check first. |
| `@fluentui/react-tag-picker` | `TagPicker` and subcomponents | Combobox-style multi-select that emits tags. |
| `@fluentui/react-swatch-picker` | `SwatchPicker`, `ColorSwatch`, `ImageSwatch`, `EmptySwatch` | Color/image grid picker. |
| `@fluentui/react-teaching-popover` | `TeachingPopover` | Multi-step coachmark / onboarding popover. |
| `@fluentui/react-motion-components-preview` | `Fade`, `Collapse`, `Scale`, `Slide`, `Blur` and `*Relaxed`/`*Snappy` variants | Drop-in motion wrappers, enter/exit aware. |
| `@fluentui/react-headless-components-preview` | Headless primitives | Behavior without styling — for fully bespoke designs. |
| `@fluentui/react-menu-grid-preview` | `MenuGrid` | 2D-arrow-navigable menu (emoji picker pattern). |
| `@fluentui/react-charts-preview` | Chart family | See section 11. |

Naming convention: a `-preview` suffix on the package, often a `_unstable`
suffix on individual exports inside otherwise-stable packages (e.g.
`useTableColumnSizing_unstable`). Treat both as the same stability tier.

---

## 8. Motion

Two layers:

1. **Tokens** (`durationFast`, `curveEasyEase`, etc. — see 4.7). Always use
   tokens for `transition-duration` and `transition-timing-function` in
   Griffel.
2. **`@fluentui/react-motion`** — declarative motion primitives backed by
   the Web Animations API. Re-exported as preview components from
   `@fluentui/react-motion-components-preview`.

### 8.1 Built-in motion components

```tsx
import { Collapse, Fade } from "@fluentui/react-motion-components-preview";

<Collapse visible={open}>
  <div>{content}</div>
</Collapse>
```

Each takes `visible` (presence) or `appear`/`exit` props and animates the
single child in/out. Variants:

- `Fade`, `FadeRelaxed`, `FadeSnappy`
- `Collapse`, `CollapseRelaxed`, `CollapseSnappy`
- `Scale`, `Slide`, `Blur`

`Relaxed` = slower; `Snappy` = faster. Default tracks the design language
norm (~ `durationGentle`).

### 8.2 `createMotionComponent`

For a one-shot animation (no enter/exit choreography):

```tsx
import { createMotionComponent, motionTokens } from "@fluentui/react-motion";

const PulseOnMount = createMotionComponent({
  keyframes: [{ opacity: 0 }, { opacity: 1 }],
  duration: motionTokens.durationGentle,
  easing: motionTokens.curveEasyEase,
});
```

### 8.3 `createPresenceComponent`

For enter/exit pairs (the workhorse for menus, drawers, dialogs):

```tsx
import { createPresenceComponent, motionTokens } from "@fluentui/react-motion";

const SlideUpPresence = createPresenceComponent({
  enter: {
    keyframes: [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
    duration: motionTokens.durationNormal,
    easing: motionTokens.curveDecelerateMid,
  },
  exit: {
    keyframes: [{ opacity: 1 }, { opacity: 0 }],
    duration: motionTokens.durationFaster,
    easing: motionTokens.curveAccelerateMid,
  },
});
```

### 8.4 Motion atoms

`AtomMotion` is the lowest-level definition unit (one keyframe set + timing).
Higher-level helpers — `createPresenceMotionVariant`, `motionVariant` — let
you stitch atoms together for staged motion.

### 8.5 FluentProvider motion config

Reduced-motion is honored automatically (`prefers-reduced-motion`). You can
explicitly set `<FluentProvider applyStylesToPortals applyMotionTokens={...}>`
in advanced cases; for app code, leave the defaults.

### 8.6 Gotchas

- **One DOM child only** for the presence wrappers; clone the child to add
  the animated style/ref.
- Keyframe `transform` must be present on both sides — pass `"none"` rather
  than omitting.
- Don't animate layout-affecting properties at high frequency; prefer
  `transform` + `opacity`.

---

## 9. Utilities

From `@fluentui/react-components` (and the underlying `react-utilities`,
`react-tabster`):

### 9.1 IDs & SSR

- `useId(prefix?, providedId?)` — stable, SSR-safe ID generation.
- `useIsomorphicLayoutEffect` — `useLayoutEffect` on client, `useEffect` on
  server. Use for DOM-measuring hooks.
- `useIsSSR()` — runtime SSR detection.

### 9.2 State & refs

- `useControllableState({ state, defaultState, initialState })` — standard
  controlled/uncontrolled prop pattern.
- `useMergedRefs(...refs)` — merge any number of refs into one.
- `useEventCallback(fn)` — stable identity, latest closure (fixes the
  classic effect-stale-callback footgun).
- `usePrevious`, `useFirstMount`, `useForceUpdate`, `useTimeout`,
  `useAnimationFrame`.

### 9.3 Outside detection

- `useOnClickOutside({ element, callback, refs, contains?, disabled? })`
- `useOnScrollOutside`

### 9.4 Slot helpers

- `slot.always(value, options)` — always renders the slot.
- `slot.optional(value, options)` — renders only if value provided.
- `slot.never(value, options)` — slot never renders (used to disable a slot
  in a customized component).
- `getIntrinsicElementProps`, `getNativeElementProps`,
  `getPartitionedNativeProps` — split user props into native-DOM-safe and
  slot-only parts when authoring components.
- `resolveShorthand`, `isResolvedShorthand`.

### 9.5 Focus & keyboard (`react-tabster`)

- `useFocusFinders()` → `{ findFirstFocusable, findLastFocusable, findNextFocusable, findPrevFocusable, findAllFocusable }`.
- `useArrowNavigationGroup({ axis, circular, memorizeCurrent, tabbable, defaultTabbable })` — returns an attribute object you spread on the container.
- `useFocusableGroup({ tabBehavior })` — make a group of focusables act as a single tab stop with internal arrow movement.
- `useTabsterAttributes`, `useFocusObserved`, `useFocusVisible`.
- `useModalAttributes({ trapFocus, alwaysFocusable })` — DIY modal focus trap.
- `useRestoreFocusSource()` + `useRestoreFocusTarget()` — pair on the
  trigger and the overlay to restore focus on close.

### 9.6 Context selector

`@fluentui/react-context-selector` — `createContext` + `useContextSelector`
that re-renders only on the selected slice. Used internally by `Menu`,
`Tree`, `DataGrid` for performance; reach for it when you build a similarly
deep, frequently-updated context.

### 9.7 Aria helpers

`@fluentui/react-aria` provides `useARIAButtonProps` to make non-button
elements act like buttons (Enter/Space activation + `role="button"` +
keyboard wiring) — used when `<Button as="div">` won't do.

---

## 10. Fluent System Icons (`@fluentui/react-icons`)

### 10.1 Naming

- Pattern: `<Name><Size><Variant>`.
- Sizes: `16`, `20`, `24`, `28`, `32`, `48` (px).
- Variants: `Regular`, `Filled`. Some icons additionally have `Light`,
  `Color`.
- Examples: `ChevronDown20Regular`, `Settings24Filled`, `Mail16Regular`.

### 10.2 Usage

```tsx
import { Settings24Regular, Settings24Filled } from "@fluentui/react-icons";

<Button icon={<Settings24Regular />} />
```

Pair `Regular`/`Filled` to indicate selected state — the convention is:
unselected = `Regular`, selected/active = `Filled`.

### 10.3 Bundle considerations

- Tree-shaking works **only** with named imports from
  `@fluentui/react-icons` directly. Do not use `@fluentui/react-icons/lib/...`
  deep imports unless you know your bundler.
- For very large icon catalogs, consider the
  `@fluentui/react-icons/fonts` subpath (icon-font version) when bundle
  size dominates over tree-shake granularity.
- Each named icon is its own module after tree-shake; importing 30 icons is
  ~30 small modules, not the whole library.

### 10.4 Sizing & color

- Size is baked into the export name (`...20...`, `...24...`). Don't try to
  resize via CSS for crispness — pick the named size that matches your
  layout.
- Color comes from `currentColor` — set `color: tokens.colorNeutralForeground2`
  on the parent (or via a Griffel class on the icon slot).

### 10.5 RTL

- `bundleIcon(FilledIcon, RegularIcon)` returns a single component that
  swaps variants via `filled` prop.
- For directional icons, import the `*RtlRegular` / `*RtlFilled` variants
  if shipped, otherwise apply `transform: scaleX(-1)` only when
  `dir === "rtl"`.

---

## 11. Charts

Two packages:

- `@fluentui/react-charting` — v8-era chart pack, still maintained, themes
  via the v8 theming system.
- `@fluentui/react-charts-preview` — v9 chart pack. Themes via
  `FluentProvider` tokens. **Use this for new v9 work.**

### 11.1 Stable v9 chart components (preview package)

| Component | Use for |
| --- | --- |
| `AreaChart` | Stacked or single-series cumulative trends over time. |
| `LineChart` | Time-series, multi-series trends; supports event annotations. |
| `VerticalBarChart` | Categorical comparison; can overlay a line series. |
| `HorizontalBarChart`, `HorizontalBarChartWithAxis` | Long category labels or ranking. |
| `GroupedVerticalBarChart` | Multi-series side-by-side bars per category. |
| `StackedBarChart`, `MultiStackedBarChart` | Part-to-whole over categories. |
| `VerticalStackedBarChart` | Stacked bars on a numeric x-axis. |
| `PieChart` | Part-to-whole, ≤5 slices. |
| `DonutChart` | Like Pie but with a center label slot — preferred for KPIs. |
| `GaugeChart` | Single KPI vs target. |
| `HeatMapChart` | Two-categorical-axes density. |
| `SparklineChart` | Inline trend in a table cell or KPI tile. |
| `TreeChart` | Hierarchy visualization. |
| `VerticalBarChartWithFormatter`, `ChartHoverCard`, `Legends` | Shared building blocks reused across chart types. |

### 11.2 Conventions

- Charts accept a `data` prop shaped per-chart (`IChartProps`,
  `ILineChartPoints`, etc.).
- Color palette comes from theme accent tokens by default; override with the
  `colors` prop only for brand-mandated palettes.
- All charts expose `Legends` slot or auto-generate; opt into `enabledLegendsWrapLines` for dense legends.
- Keyboard navigation, screen-reader summaries, and focus rings are built
  in (WCAG 2.1 AA target).

### 11.3 When to reach where

- **Dashboard / KPI tile**: `DonutChart` or `GaugeChart` + a `Sparkline`.
- **Trend over time**: `LineChart` (multi-series) or `AreaChart` (single,
  emphasize volume).
- **Compare categories**: `VerticalBarChart` if labels are short,
  `HorizontalBarChart` if labels are long or ranked.
- **Drill / hierarchy**: `TreeChart` or, for non-chart hierarchies, the
  `Tree` data-display component instead.

### 11.4 Gotchas

- The preview package is on `0.x` — pin and read the changelog before bumps.
- Don't mix `react-charting` and `react-charts-preview` in the same view;
  legends / tooltips will look mismatched.
- For very large datasets, downsample on the data layer; the charts are
  SVG-based and will re-render fully on data changes.

---

## 12. Decision quick-reference

- **Need a form?** `Field` around an `Input` / `Combobox` / `Dropdown` /
  `Switch` / etc. Drive layout with `gap: tokens.spacingVerticalM`.
- **Need a confirm/cancel modal?** `Dialog` with `modalType="alert"`.
- **Hover help?** `Tooltip` (text). For rich content / focus-sticky, use
  `Popover`.
- **Right-click / kebab menu?** `Menu` with appropriate `MenuTrigger`.
- **Toast vs MessageBar?** Transient → `Toast`. Persistent / inline page
  message → `MessageBar`.
- **List of records, sortable/selectable?** `DataGrid`. Static or
  read-only? `Table`.
- **App shell nav?** `NavDrawer` + `Nav*` parts for the rail; `Breadcrumb`
  for path; `TabList` for view-level switching inside a page.
- **Loading?** `Skeleton` (structure-aware) > `Spinner` (action-bound) >
  `ProgressBar` (determinate or banner).
- **Date / time / color / calendar?** Compat package — there is no v9
  stable equivalent today.
- **Multi-select chips / token field?** `TagPicker` (preview) + `TagGroup`
  (preview).
- **Animate enter/exit?** `Fade`/`Collapse`/`Scale`/`Slide` from
  `react-motion-components-preview`. For one-off effects,
  `createMotionComponent`.
- **New low-level primitive?** Compose `slot.*` helpers, `makeResetStyles`
  for the base layer, and `react-tabster` hooks for keyboard/focus.

---

## 13. Anti-patterns

- Hard-coding `#fff`, `8px`, `Segoe UI` — use tokens.
- Wrapping every component in a custom `styled` — use `makeStyles` +
  `mergeClasses` directly.
- Multiple `FluentProvider`s at the root — one root, nested only to switch
  theme/dir/density.
- Reading tokens via `getComputedStyle` — import `tokens` from
  `@fluentui/react-components`.
- Replacing keyboard handling in a `Menu` / `Tree` / `DataGrid` — the
  built-in roving focus is correct; extend, don't override.
- Importing from `@fluentui/react-components/lib/...` deep paths — use the
  package root or the partitioned package.
- Mixing v8 (`@fluentui/react`) and v9 (`@fluentui/react-components`)
  visuals without `react-portal-compat` and a deliberate migration plan.
- Reaching for `react-charting` (v8) in new v9 code — use
  `react-charts-preview`.
- Using `_unstable` exports in production without pinning and a removal
  plan.

---

## 14. References

- Storybook: https://storybooks.fluentui.dev/react/
- GitHub monorepo: https://github.com/microsoft/fluentui
- Stable component packages: https://github.com/microsoft/fluentui/tree/master/packages/react-components
- Theming overview: https://learn.microsoft.com/en-us/shows/fluent-ui-insights/fluent-ui-insights-theming-in-v9
- Styles handbook (RFC): https://github.com/microsoft/fluentui/blob/master/docs/react-v9/contributing/rfcs/react-components/styles-handbook.md
- Motion definition RFC: https://github.com/microsoft/fluentui/blob/master/docs/react-v9/contributing/rfcs/react-components/convergence/motion-definition-n-apis.md
- Icons catalog: https://github.com/microsoft/fluentui-system-icons
- Charts preview: https://www.npmjs.com/package/@fluentui/react-charts-preview

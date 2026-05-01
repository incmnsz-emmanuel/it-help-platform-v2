# web-portal

Centro de apoyo de TI — internal IT support portal for INCMNSZ. Spanish UI, Next.js App Router, FluentUI v9. Read the root `CLAUDE.md` first; this file only documents project-specific deltas.

## Modules and routes

The app is split into per-module shells. Root `app/layout.tsx` only mounts `<Providers>`; each module's `layout.tsx` instantiates `<AppShell railItems={...}>` with its own rail. Module layouts are `"use client"` because they construct icon JSX at module scope.

### Portal module — `app/(portal)/`
Route group, so URLs stay flat.
- `/` — `ToolsGrid` of 5 service cards.
- `/terms`, `/privacy`, `/about` — `LegalView` (left content + sticky right TOC, IntersectionObserver-driven active section, `scrollIntoView({behavior:'smooth'})` jumps).
- Rail: single item **Inicio** (`HomeRegular`/`HomeFilled`).

### Directory module — `app/directory/`
- `/directory` → `redirect("/directory/contact/extensions")` (server component).
- `/directory/contact/` — sub-layout owns the **Contactos** Title2 + description and a `TabList` whose `selectedValue` is derived from `usePathname` and `onTabSelect` calls `router.push(value)`. Tabs:
  - `/directory/contact/extensions` — Extensiones table.
  - `/directory/contact/phones` — Teléfonos table.
  - `/directory/contact` itself redirects to extensions.
- `/directory/emails` — Correos electrónicos table (no sub-tabs; Title2 + description inline).
- Rail items: **Contactos** (`CallRegular`/`CallFilled`, href `/directory/contact`, `matchPrefix: true`) and **Correos** (`MailRegular`/`MailFilled`, href `/directory/emails`, `matchPrefix: true`).

### Tools module — `app/tools/`
"Herramientas de Apoyo" — generators for administrative forms. Uses `AppShell`'s optional `subNav` slot (a second sidebar between rail and main content, styled like the main panel: `Background1`, `shadow16`, `borderTopLeftRadius: 12px`).
- `/tools` and `/tools/hr` → `redirect("/tools/hr/vacations")`.
- `/tools/hr/vacations` — Vacaciones form (see "Vacaciones form" below).
- `/tools/hr/day-watch` — Guardias placeholder page.
- Rail: single item **Formatos** (`DocumentBulletListRegular`/`Filled`, href `/tools`, `matchPrefix: true`).
- SubNav (`ToolsSubNav`): no title, no item icons — text-only items grouped under section labels. Section **Recursos Humanos** holds **Vacaciones** and **Guardias**. Active item gets a 3px `colorNeutralForeground1` pill on the left edge (matches the rail's pill style — brand color was rejected).
- `SubNavConfig` shape: `{ title?, sections: [{ label?, items: [{ href, label, matchPrefix? }] }] }`. Sections with a `label` render a semibold caption above their item list; sections without a label hide the caption. `title` is optional and only used as the `aria-label` of the nav element when present.
- Tools pages are **left-aligned** (no `marginInline: auto`) with `maxWidth: 780px`, padding `spacingVerticalXXXL` on all four sides. The form inside uses no extra max-width.

### Support / Cases module — `app/support/cases/`
Two route shapes share the `cases/` folder:
- `(list)/` route group owns the tabbed list shell — `layout.tsx` (Title2 + description + `TabList` + `NewCaseButton`) wraps `recent/` (status ≠ Cerrado) and `archived/` (status === Cerrado), plus `(list)/page.tsx` redirecting `/support/cases` → `/recent`. The route group exists so the case-detail page does **not** inherit the Recientes/Archivados tabs.
- `[caseNumber]/page.tsx` is the case-detail view. The list links to `/support/cases/${caseNumber}` from `shared.tsx`'s `CaseNumberCell`.
- `shared.tsx` exports `SupportCase`, the 12-row `ROWS` sample, the list `COLUMNS`, plus `CATEGORY_OPTIONS` / `TOOL_OPTIONS` arrays consumed by the detail page's editable-tag dropdowns. `NewCaseButton.tsx` lives at the cases root so both `(list)/` and `[caseNumber]/` can import it.
- Detail page layout: full-bleed flex row inside `<main>` (no outer `maxWidth` / page padding) split by a 1px `colorNeutralStroke2` `borderRight`. Left area (`flex: 1`, `overflow-y: auto`) holds breadcrumb + subject header + the white shadowed `Detalles del caso` card (`shadow8`, `borderRadius: 16px`) + a flat tabs section (`Casos relacionados` / `Historial de caso`). Right area (420px, `flex` column, no scroll) hosts the `Conversación` / `Archivos` `TabList`; chat messages are `flex: 1 + overflow-y: auto`, the composer is a sibling pinned at the bottom. Below 1024px (`useIsNarrow` from `app/components/auth/useIsNarrow`) the row collapses into a top-level `TabList` (**Detalles** / **Comunicación**) that mounts only the active area at full width — the divider's `borderRight` is dropped on the left area in narrow mode.
- Detail card item shape: `<DetailItem icon label>{children}</DetailItem>` — icon column on the left (`colorNeutralForeground3`, 20px), stacked label + value on the right. Categoría(s) and Herramienta(s) render `EditableTags` (circular `<Tag dismissible>` with `maxWidth: 240px` + ellipsis on `primaryText` + `Tooltip`, plus a circular `+` `Popover` with a Fluent `Dropdown` filtered against already-selected values; the `+` button is disabled when every option is already added). Solicitante(s) and Agente(s) asignado(s) render `PeopleStack` — single `Avatar` or `AvatarGroup layout="stack"` with per-avatar `Tooltip` for the name; `partitionAvatarGroupItems` caps at 4 inline before overflow.
- Long Spanish dates are built by hand (`formatLongEs` against a `MONTHS_ES` array) — `Intl.DateTimeFormat` with `month: "long"` produces a hydration mismatch (Node ICU writes "a las 09:12", browser writes ", 09:12").

## AppShell shell layout

Shared by every module (`app/components/AppShell.tsx`).

- **Panel group**: a flex wrapper around the subnav slot + `<main>` (`z-index: 2`). Purely a layout container — no background, shadow, or radius.
- **Content panel** (`<main>`): `Background1`, `shadow16`, `borderTopLeftRadius: 12px`, `z-index: 2` so it paints in front of the subnav slot and its `shadow16` casts over the subnav's right edge.
- **SubNav slot**: `z-index: 1`, `width: 260px` (`box-sizing: content-box`) + `paddingRight: 12px` + `marginRight: -12px`. The padding insets the inner `ToolsSubNav` so items are not hidden by the content panel that overlaps the slot's right 12px. The negative margin pulls the next sibling (content panel) back over that padded strip, so the subnav still bleeds under the content's `borderTopLeftRadius` and fills the curved cutout — no visible notch at the seam. `overflow: hidden`. Owns its own `Background1`, `shadow16`, and `borderTopLeftRadius: 12px`. The inner `ToolsSubNav` root must NOT carry shadow/radius — the slot's `overflow: hidden` would clip a child's shadow, so elevation lives on the slot. On narrow viewports both `width` and `marginRight` collapse to 0.
- **Rail slot**: `z-index: 0`, fixed 84px width.
- **Responsive collapse**: both rail and subnav slots animate width 0↔full width via a 120ms transition (`curveEasyEase`), and the inner content slides via `SlideSnappy` (`outX: -100%`, `animateOpacity`, `unmountOnExit`, 120ms). Triggered by `useIsNarrow("(max-width: 768px)")` so the layout reflows smoothly when crossing the breakpoint.
- Rail and `ToolsSubNav` root both declare `height: 100%` so they fill the slot. Without it the flex slot collapses to content height and the cards look truncated.

## Vacaciones form (`app/tools/hr/vacations/page.tsx`)

Generates the HR vacations form. Shared Spanish calendar/locale helper at `app/components/spanishCalendar.ts` (`spanishCalendarStrings` for `CalendarStrings`, `formatDateEs` for `dd/mm/aaaa` output, `parseDateEs` for typed input).

- Layout: title + description + form. Form is a CSS grid with `gridTemplateColumns: repeat(auto-fit, minmax(280px, 1fr))` so it reflows from 2→1 column based on **container width** (not viewport breakpoints). The dates row uses `minmax(180px, 1fr)` and reflows 3→2→1; the hours row uses `minmax(240px, 1fr)`.
- Inputs: `Input` (Nombre, Número de empleado), `Combobox freeform clearable` for Departamento (filter is client-side `localeCompare` includes), `Dropdown` (Periodo, Jornada). The `¿Quién autoriza?` row is a flex layout — `Dropdown` Título with `style={{ minWidth: 0, width: 120 }}` (the Fluent Dropdown ships an internal min-width that overrides flex basis without explicit `minWidth: 0`) and a flexing `Input` Nombre, gap `spacingHorizontalM`.
- Dates: `DatePicker` from `@fluentui/react-datepicker-compat` with `strings={spanishCalendarStrings}`, `formatDate={formatDateEs}`, `parseDateFromString={parseDateEs}`, `allowTextInput`, and `style={{ width: '100%' }}` (the picker doesn't fill its grid cell otherwise). End date enforces `minDate={startDate}` and the `onEndDate` handler clamps any earlier value back to start. End picker is `disabled` until a start date is chosen.
- Días total: `SpinButton` showing inclusive day count (`endDate - startDate + 1`); changing it moves `endDate = startDate + (n - 1)`. Disabled until start date exists.
- Hours: `TimePicker` from `@fluentui/react-timepicker-compat` with `hourCycle="h12"`, `startHour={0}`, `endHour={24}`, `increment={30}`, `style={{ width: '100%' }}`.
- Notes: `Textarea`, `rows={4}`, `resize="vertical"`. Only field that is **not** required.
- Submit: primary `SplitButton` inside a `Menu`. Primary action = "Carta completo"; menu options "Carta completo" / "Media carta". Disabled until every required field passes. Submission currently logs the payload — wire to the real generator when it lands.
- Required validation is computed inline (no library); no per-field error UI yet. `Field required` shows the `*` marker.
- `DEPARTMENTS` is a 65-item INCMNSZ-flavored list (directorates, subdirectorates, clinical specialties, admin areas) — placeholder until HR provides a real source.

## App-specific UI

- Brand text "Centro de apoyo de TI" (no icon), links to `/`.
- App launcher (`GridDotsRegular` subtle button) sits to the **left** of the brand. Hidden when `pathname === "/"` to avoid duplicating the home dashboard's tools grid. Opens a `Popover` (320px wide, `borderRadius: 12px`) with a 3-column tile grid mirroring the home cards — Soporte / Directorio / Herramientas active, Guías / Cursos rendered as `aria-disabled` tiles (`opacity: 0.55`, no link wrap).
- Header buttons: `QuestionRegular` (menu, subtle) and `SettingsRegular` (drawer, subtle), then a subtle text `Button` **"Iniciar sesión"** (no avatar/icon). Tooltips on the icon buttons: "Preguntas frecuentes", "Opciones".
- Help menu: top item **Subdirección de TI** (opens `https://www.incmnsz.mx/opencms/contenido/administracion/subINF/objetivo.html` in a new tab) with submenu **Redes e Infraestructura** + **Desarrollo y Mante. de Sistemas** (matching `/Informatica/` and `/Sistemas/` paths). Divider, then **Términos y condiciones** / **Política de privacidad** / **Acerca de** routing via `router.push`.
- Settings drawer: section **Apariencia** with `Field` "Tema" + `Dropdown` (Sistema/Claro/Obscuro). Footer Cancelar/Guardar; theme commits only on Save.

## Tools (home cards)

| Title | Icon | Status |
|---|---|---|
| Soporte de TI | `PersonSupportRegular` | active, links to `#` |
| Directorio | `BookDatabaseRegular` | active, links to `/directory/contact/extensions` |
| Herramientas de Apoyo | `ClockToolboxRegular` | active, links to `/tools/hr/vacations` |
| Guías y referencias | `DirectionsRegular` | En desarrollo |
| Cursos | `LearningAppRegular` | En desarrollo |

## Directory tables (`DirectoryDataGrid`)

Shared component at `app/components/DirectoryDataGrid.tsx`. Used by Extensiones, Teléfonos, and Correos. Read the root CLAUDE's "Tabular data pattern" first; project-specific deltas:

- **Toolbar**: `Filtros` button is rendered as a disabled placeholder for now (no menu, no filter state). `Columnas` is fully wired and toggles column visibility.
- **Per-column config** (`GridColumn<T>`): `key`, `label`, `accessor: (row) => string`, optional `render`, `sortable`, `filterable` (currently unused), `defaultVisible`, `defaultWidth`, `minWidth`, `compare`.
- **Status column** uses `StatusBadge` → `PresenceBadge` mapping: `Activo`/`Activa` → `available`, `Inactivo`/`Inactiva` → `blocked`, `Mantenimiento`/`En mantenimiento` → `away`, anything else → `unknown`.
- **Disponibilidad column** uses `AvailabilityCell` with the `Availability = string | { time, days }` shape: bare strings ("24/7", "No disponible") render as plain `Text`; objects render `time` wrapped in a `Tooltip` whose content is `days`. The accessor returns `availabilityText(value)` so search/sort still work on the time string.
- **Sortable columns**: `Extensión interna` (extensions) and `Correo electrónico` (correos). Default sort uses `localeCompare` with `numeric: true` so extension numbers sort 1001 → 1002 → 2110.
- **Width**: `Correo electrónico` ships `defaultWidth: 280`, `minWidth: 200` so full addresses fit by default.
- **Pagination**: defaults to `pageSize=10` with options `[10, 25, 50]`. Footer always renders when `filtered.length > 0`.

### Auth module — `app/(auth)/`

Routes (`/signin`, `/signup`, `/forgot-user`, `/forgot-password`) live in a route group so they bypass `AppShell` — the root layout only mounts `<Providers>`. Each page is a single client component that owns its multi-step state inline: a `step` string and a `direction` (`"forward" | "back"`) computed from `STEP_ORDER`. Steps swap via `StepTransition` (re-keyed Fluent `Slide` from `react-motion-components-preview`, `outX = ±24px`, opacity, 200ms); the children are wrapped in a `<div>` because the motion factory requires a ref-forwarding child.

- **Step graphs**: signin `email → method → (verify | password)`; signup `email → verify → details → name`; forgot-user `employee → method → (verify | password)`; forgot-password `email → method → (verify | dob) → newPassword`. The 6-digit verify code is plain `<input>` boxes (Fluent has no OTP control). The signup `details` step has two independent `Checkbox`es — `addAuthInfo` reveals + requires DOB, `addPassword` reveals + requires Contraseña/Repetir (≥8 chars, ≥1 upper, ≥1 lower, plus match); Siguiente gates on `(!addAuthInfo || dobValid) && (!addPassword || passwordValid)` and reads "Omitir" until either box is checked.
- **`AuthCard`**: title is a plain `<h1>` at `fontSizeBase600`/`fontWeightSemibold` — **not** Fluent `Title2`, which renders heavier and at the wrong scale. Brand "Centro de apoyo de TI" is a Next `<Link href="/">` styled as a subtle button (`colorNeutralForeground4`, hover `colorSubtleBackgroundHover`). Optional email chip is `Tag shape="circular" appearance="outline"`.
- **Card width lives on the shell**, not on `AuthCard`. The 440px width is set in `StepTransition`'s outer flex shell; without it, the Slide-wrapped flex item collapses to content width and successive steps render at different widths.
- **Responsive**: at `max-width: 520px` the card goes full-bleed (transparent, no shadow/radius, fills viewport) and `useIsNarrow` (a tiny `useSyncExternalStore` hook) swaps every `Input`/`Button`/`Dropdown`/`Combobox` from `medium` → `large`.
- **Field label spacing**: every `Field` (and the manual `<InfoLabel>` rows) carries `className={styles.field}` which is `display: flex; flex-direction: column; > :first-child { marginBottom: 6px }`. The flex column is required because `InfoLabel` is `inline-flex` by default and would otherwise sit beside the input; Fluent's built-in Field gap is also too tight for this layout.
- **DOB row** uses `gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr)"` with one `Fecha de nacimiento` `InfoLabel` above three unlabeled controls (Mes/Día Dropdowns + Año Input). Each control needs `className={styles.fullWidth}` (`width: 100%; minWidth: 0`); without `minWidth: 0`, Fluent's internal Dropdown min-width pushes "Año" past the card edge.
- **`AuthShell`** owns the page background (radial gradients tinted with `colorBrandBackground2` + `colorNeutralBackground1Selected`) and the footer (three Next `<Link>`s styled neutral, plus a "Más información" `Dialog` whose close lives in the `DialogTitle action` slot with `DismissRegular` — no footer button). The "Más información" trigger is a `FluentLink as="button" inline` with `font: inherit` so it matches the surrounding `fontSizeBase200` and removes the default underline.
- **Griffel border shorthands**: the 6-digit code inputs use four directional `borderTop/Right/Bottom/Left` shorthands plus per-side `borderTopColor` etc. for `:focus`. Griffel rejects the four-side shorthands (`border`, `borderColor`, `borderWidth`, `borderStyle`) with TS2322 "Type 'string' is not assignable to type 'undefined'".

## Decisions worth remembering

- Icons stay neutral gray (`colorNeutralForeground1/2`), **not** brand blue. The only brand-colored element is the "En desarrollo" `Tag` (`appearance="brand"`).
- Card icon banner is solid `colorNeutralBackground3` (gradient was rejected).
- Card title `fontSizeBase300`, description `fontSizeBase200` with `colorNeutralForeground3`.
- `LegalView` content column capped at `minmax(0, 800px)` with a 240px TOC lane, `justifyContent: center`.
- Spanish copy on the legal pages is placeholder; real legal text comes from the institution.
- Directory sample rows in `extensions/page.tsx`, `phones/page.tsx`, `emails/page.tsx` are placeholder data; real data will replace them once the institution provides a source.
- Page padding for content pages is symmetric `spacingVerticalXXXL` on all four sides (no separate horizontal value); legacy `${vXXXL} ${hXXL}` was rejected.
- Only the root `/` home dashboard (`(portal)/page.tsx`) is centered with `maxWidth: 1280px` + `marginInline: auto`. Every other module page/layout (Directory, Cases, LegalView) is full-bleed — content fills the panel width, only `padding: spacingVerticalXXXL` insets it. Tools pages are left-aligned (`maxWidth: 780px`, no `marginInline: auto`) for narrow forms.
- Top-left corner radius on content/subnav panels is a literal `"12px"` — Fluent's largest non-circular token (`borderRadiusXLarge`) is 8px and was deemed too small.
- AppShell exposes elevation via `shadow16` (was `shadow8`); applies to both content panel and subnav slot.

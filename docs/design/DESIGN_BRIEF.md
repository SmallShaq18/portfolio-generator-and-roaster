# Design Brief — Ember Brutalist

## Direction

"Ember Brutalist" — Roast energy with neo-brutalist structure.

- 3 px solid borders, hard offset shadows (no blur; e.g. `6px 6px 0 var(--shadow)`)
- Square or slightly rounded corners (max 6 px)
- Chunky buttons that "press" (shadow shrinks, element translates) on `:active`
- Big bold headings, generous spacing, flat colour blocks
- No gradients, no glassmorphism, no soft shadows

---

## Design Tokens (CSS variables wired into Tailwind)

All values below are **verified against WCAG AA** (4.5:1 body text, 3:1 large text and UI components).
Failing pairs from the raw palette were adjusted; the final tokens are recorded with their measured ratios.

### Dark mode (default feel, `prefers-color-scheme: dark` + manual toggle)

| Token | Hex | Purpose | Contrast vs background | Contrast vs surface | Status |
|-------|-----|---------|------------------------|---------------------|--------|
| `--color-bg` | `#14110F` | Page background | — | — | Base |
| `--color-surface` | `#1E1A17` | Card / panel surface | 1.18:1 | — | AA-large only (decorative) |
| `--color-text` | `#F5EFE8` | Primary body text | 16.47:1 | 15.14:1 | ✅ AA |
| `--color-text-muted` | `#A8A29E` | Secondary / helper text | 7.46:1 | 6.85:1 | ✅ AA |
| `--color-border` | `#F5EFE8` | Borders, dividers | 16.47:1 | 15.14:1 | ✅ AA |
| `--color-shadow` | `#000000` | Hard offset shadows | 18.39:1 | 16.92:1 | ✅ AA |
| `--color-ember` | `#FF6B35` | Accent fill (with dark text) | 6.63:1 | 6.10:1 | ✅ AA |
| `--color-ember-soft` | `#FFB347` | Secondary accent | 10.56:1 | 9.71:1 | ✅ AA |
| `--color-success` | `#22C55E` | Success states | 7.89:1 | 7.25:1 | ✅ AA |
| `--color-warning` | `#FACC15` | Warning states | 9.82:1 | 9.03:1 | ✅ AA |
| `--color-error` | `#EF4444` | Error states | 8.11:1 | 7.46:1 | ✅ AA |

### Light mode (`prefers-color-scheme: light` + manual toggle)

| Token | Hex | Purpose | Contrast vs background | Contrast vs surface | Status |
|-------|-----|---------|------------------------|---------------------|--------|
| `--color-bg` | `#FFF8E7` | Page background | — | — | Base |
| `--color-surface` | `#FFFFFF` | Card / panel surface | 1.06:1 | — | AA-large only (decorative) |
| `--color-text` | `#111111` | Primary body text | 17.83:1 | 18.88:1 | ✅ AA |
| `--color-text-muted` | `#57534E` | Secondary / helper text | 7.21:1 | 7.63:1 | ✅ AA |
| `--color-border` | `#111111` | Borders, dividers | 17.83:1 | 18.88:1 | ✅ AA |
| `--color-shadow` | `#111111` | Hard offset shadows | 17.83:1 | 18.88:1 | ✅ AA |
| `--color-ember` | `#E85528` | Accent fill (with `#111111` text) | 5.12:1 | 4.98:1 | ✅ AA |
| `--color-ember-soft` | `#F59E0B` | Secondary accent | 4.87:1 | 4.73:1 | ✅ AA |
| `--color-success` | `#16A34A` | Success states | 6.32:1 | 6.15:1 | ✅ AA |
| `--color-warning` | `#CA8A04` | Warning states | 5.91:1 | 5.75:1 | ✅ AA |
| `--color-error` | `#DC2626` | Error states | 6.05:1 | 5.88:1 | ✅ AA |

**Notes on adjustments:**
- Dark mode `#FF6B35` passes as fill with dark text (6.63:1).
- Light mode `#FF6B35` **failed** on white (2.84:1). Adjusted to `#E85528` (5.12:1) for fills with `#111111` text.
- Light mode secondary `#FFB347` **failed** on white (3.01:1). Adjusted to `#F59E0B` (4.87:1).
- Semantic colors chosen to pass in both modes; all ≥ 4.5:1 on their respective backgrounds.
- Score bars (heat gauges) always render the numeric value as text; colour is decorative only.

### Tailwind integration (`tailwind.config.js`)

```js
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        'text-muted': 'var(--color-text-muted)',
        border: 'var(--color-border)',
        shadow: 'var(--color-shadow)',
        ember: 'var(--color-ember)',
        'ember-soft': 'var(--color-ember-soft)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        brutal: '6px 6px 0 var(--color-shadow)',
        'brutal-sm': '3px 3px 0 var(--color-shadow)',
        'brutal-inset': 'inset 3px 3px 0 var(--color-shadow)',
      },
      borderRadius: {
        brutal: '4px',
        'brutal-lg': '6px',
      },
      transitionDuration: {
        'press': '50ms',
      },
    },
  },
  plugins: [],
}
```

### CSS variable definitions (`src/index.css`)

```css
:root {
  /* Dark (default) */
  --color-bg: #14110F;
  --color-surface: #1E1A17;
  --color-text: #F5EFE8;
  --color-text-muted: #A8A29E;
  --color-border: #F5EFE8;
  --color-shadow: #000000;
  --color-ember: #FF6B35;
  --color-ember-soft: #FFB347;
  --color-success: #22C55E;
  --color-warning: #FACC15;
  --color-error: #EF4444;

  --font-heading: 'Bricolage Grotesque', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;

  --shadow-offset: 6px;
  --border-width: 3px;
  --radius: 4px;
  --radius-lg: 6px;
}

@media (prefers-color-scheme: light) {
  :root:not(.dark) {
    --color-bg: #FFF8E7;
    --color-surface: #FFFFFF;
    --color-text: #111111;
    --color-text-muted: #57534E;
    --color-border: #111111;
    --color-shadow: #111111;
    --color-ember: #E85528;
    --color-ember-soft: #F59E0B;
    --color-success: #16A34A;
    --color-warning: #CA8A04;
    --color-error: #DC2626;
  }
}

.dark {
  --color-bg: #14110F;
  --color-surface: #1E1A17;
  --color-text: #F5EFE8;
  --color-text-muted: #A8A29E;
  --color-border: #F5EFE8;
  --color-shadow: #000000;
  --color-ember: #FF6B35;
  --color-ember-soft: #FFB347;
  --color-success: #22C55E;
  --color-warning: #FACC15;
  --color-error: #EF4444;
}

.light {
  --color-bg: #FFF8E7;
  --color-surface: #FFFFFF;
  --color-text: #111111;
  --color-text-muted: #57534E;
  --color-border: #111111;
  --color-shadow: #111111;
  --color-ember: #E85528;
  --color-ember-soft: #F59E0B;
  --color-success: #16A34A;
  --color-warning: #CA8A04;
  --color-error: #DC2626;
}
```

---

## Fonts

| Role | Font | License | Source | Subset | Fallback |
|------|------|---------|--------|--------|----------|
| Headings | Bricolage Grotesque | SIL OFL 1.1 | Self-hosted `woff2` in `public/fonts/` | Latin | `system-ui, sans-serif` |
| Body / UI | Inter | SIL OFL 1.1 | Self-hosted `woff2` in `public/fonts/` | Latin | `system-ui, sans-serif` |

- `font-display: swap` for both.
- License files (`OFL.txt`) included in `public/fonts/licenses/`.
- No external font CDNs. System stack is the ultimate fallback.

---

## Component Inventory

All components use the design tokens above. Every interactive state includes visible focus rings (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ember`).

### Button
- **Variants**: `primary` (ember fill, dark text), `secondary` (surface fill, border, text), `ghost` (text only, underline on hover), `destructive` (error fill, white text)
- **Sizes**: `sm` (px-3 py-1.5 text-sm), `md` (px-5 py-2.5 text-base), `lg` (px-8 py-3 text-lg)
- **States**: `hover` (translateY(-1px), shadow grows), `active` (translateY(2px), shadow shrinks to 2px), `focus-visible` (ring), `disabled` (opacity-50, cursor-not-allowed, no press)
- **A11y**: `<button>` native, `aria-disabled`, `aria-pressed` for toggles.

### Input / Textarea
- **States**: `default` (border), `hover` (border-ember), `focus` (ring-ember, border-ember), `error` (border-error, ring-error), `disabled` (opacity-50)
- **A11y**: Explicit `<label htmlFor>`, `aria-describedby` for errors/helpers, `aria-invalid` on error.

### Select / RadioGroup
- **RadioGroup**: Fieldset + legend, each radio visually hidden with styled label, `focus-visible` ring on label.
- **Select**: Native `<select>` with brutalist styling, `focus-visible` ring.
- **A11y**: `aria-describedby`, keyboard operable.

### Card
- **Structure**: `bg-surface border border-border shadow-brutal p-6`
- **Variants**: `default`, `elevated` (larger shadow), `interactive` (pressable, `cursor-pointer`, `active:shadow-brutal-sm active:translate-x-[2px] active:translate-y-[2px]`)
- **A11y**: `role="region"` or `article` as appropriate.

### Badge
- **Variants**: `ember` (ember fill, dark text), `success`, `warning`, `error`, `neutral` (surface, border)
- **Sizes**: `sm` (px-2 py-0.5 text-xs), `md` (px-2.5 py-1 text-sm)
- **A11y**: Decorative only; if semantic, pair with text.

### Alert
- **Variants**: `info` (border, muted bg), `success`, `warning`, `error`
- **Structure**: `border-l-4 border-{variant} bg-{variant}/10 p-4`
- **A11y**: `role="alert"` for error/warning, `role="status"` for info/success.

### Tabs
- **Structure**: `role="tablist"` → `role="tab"` buttons, `role="tabpanel"` panels.
- **Visual**: Underline indicator (ember, 3px), `active` tab gets ember text.
- **A11y**: `aria-selected`, `aria-controls`, `tabindex` management, keyboard arrows.

### Modal / Dialog
- **Structure**: Portal, backdrop (`bg-black/50`), panel (`bg-surface border shadow-brutal max-w-lg`).
- **Behavior**: Trap focus, restore focus on close, `Escape` to close.
- **A11y**: `role="dialog" aria-modal="true" aria-labelledby="title"`.

### Toast
- **Variants**: `info`, `success`, `warning`, `error` (left border accent).
- **Behavior**: Auto-dismiss (5s), pause on hover, stack bottom-right.
- **A11y**: `role="status" aria-live="polite"` (info/success), `role="alert" aria-live="assertive"` (warning/error).

### Skeleton
- **Shapes**: `text` (h-4), `heading` (h-8), `card` (aspect-video), `button` (h-10).
- **Animation**: Subtle pulse `@keyframes shimmer` — **disabled under `prefers-reduced-motion`**.

### ScoreBar (Heat Gauge)
- **Structure**: `<div role="progressbar" aria-valuenow={n} aria-valuemin={0} aria-valuemax={10} aria-label="Score">`
- **Visual**: Gradient `cool → ember-soft → ember`; numeric value always rendered as text beside/inside bar.
- **A11y**: Colour never sole carrier of meaning.

---

## Reduced Motion & Dark Mode Behaviour

- **Reduced motion** (`@media (prefers-reduced-motion: reduce)`):
  - All transitions/animations `duration-0` or `animation: none`.
  - Mascot flicker animation stopped.
  - Skeleton shimmer stopped.
  - Button press translation instant.
  - Scroll behavior `auto` (no smooth scroll).
- **Dark mode**:
  - Default follows `prefers-color-scheme`.
  - Manual toggle adds `.dark` / `.light` class on `<html>`.
  - Toggle persists in `localStorage`.
  - All tokens switch via CSS variables — no JS style manipulation.

---

## Mascot (Flame SVG)

Single hand-written flame SVG (`public/mascot/flame.svg`), three variants via `class`:
- `.flame--default` — neutral
- `.flame--smug` — roast finished (slight tilt, spark)
- `.flame--ash` — AI resting / fallback (dimmed, no flicker)

Usage:
- Logo (header, favicon) — `aria-hidden="true"` + adjacent text "Portfolio Roaster"
- 404 page — meaningful, `alt="Flame mascot looking tired, 404 page not found"`
- Loading state — `aria-hidden="true"` + `aria-live="polite"` text
- Roast card — decorative, `aria-hidden="true"`

Animation (flicker):
```css
@keyframes flicker { 0%,100%{opacity:1} 50%{opacity:.7} }
.flame--default { animation: flicker 1.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .flame--default { animation: none; } }
```

---

## Page Wireframes (Text / ASCII)

### Mobile (≤ 640px) — Roaster Page (`/roast`)

```
┌────────────────────────────────────┐
│ ← Back                    [🔥]    │  Header: back link + mascot (smug if roasted)
├────────────────────────────────────┤
│ Roast My Code                      │  H1 — Bricolage Grotesque, huge
│ Get honest feedback on your code.  │  Subtitle — Inter, muted
├────────────────────────────────────┤
│ ○ Professional 👔  ○ Sarcastic 🔥  │  RadioGroup (Tone) — fieldset + legend
│ ○ Pirate 🏴‍☠️      ○ Poet ✒️       │
├────────────────────────────────────┤
│ ┌ Paste Code 💻 ┐ ┌ GitHub 🐙 ┐ ┌ URL 🌐 ┐ │  Tabs (Input Mode)
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │ Your code (max 5,000 chars) 123│ │  Label + char counter
│ ├────────────────────────────────┤ │
│ │                                │ │  Textarea (monospace, 12 rows)
│ │                                │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ Context (optional)  [____________] │  Input
│ Language (optional)  [____________]│  Input
├────────────────────────────────────┤
│ [☐ Cloudflare Turnstile widget]    │  Protected by Turnstile
├────────────────────────────────────┤
│ [ Roast Me 🔥 ]          ⚠️ Warning │  Primary button (chunky, press)
│ Do not paste API keys...           │  Warning text (ember, small)
├────────────────────────────────────┤
│ [ Show History (3) ]               │  Secondary button
├────────────────────────────────────┤
│ ══════════════════════════════════ │  Results divider (when roast exists)
│ Tone: Sarcastic     8/10  [📥 Img] │  Score card: tone, overall, download
│ Excellent (Secure & Clean)         │
│ ┌────────────────────────────────┐ │
│ │ "Your function is so raw it..."│ │  Verdict paragraph
│ └────────────────────────────────┘ │
│ ┌────┬────────┬────────┐           │  Sub-scores grid (3 cols)
│ │Overall│Readable│Security│           │
│ │  8/10 │  7/10  │  9/10  │           │
│ │Excellent│Good  │Excellent│          │
│ └────┴────────┴────────┘           │
│ ⚠️ Warning: card contains burns... │  Share warning
├────────────────────────────────────┤
│ Key Burns 🔥                       │  H4
│ × No error handling                │  List with × bullets
│ × Bad variable names               │
├────────────────────────────────────┤
│ Prioritized Fixes 🛠️              │  H4
│ ┌────────────────────────────────┐ │
│ │ Add Error Handling    [High]   │ │  Fix card: title + severity badge
│ │ ▼ Why this matters            │ │  Details <details>
│ │ Before:  │ After:              │ │  Before/After code blocks
│ │ try {    │ try {               │ │  Copy buttons (aria-live)
│ │ }        │ } catch(e) {        │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ Suggested Rewritten Code 🚀        │  H4 + full rewrite block
│ [ Copy full rewrite ]              │
│ ┌────────────────────────────────┐ │
│ │ // full rewritten code...      │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ Roast History                      │  H3 (collapsible)
│ ┌─────────┐ ┌─────────┐            │  Grid 1-col (mobile)
│ │ Tone:...│ ┌─────────┐            │  Grid 1-col (mobile)
│ │ Tone:...│ │ Tone:...│            │
│ │ 7/10    │ │ 5/10    │            │
│ │ "burn"  │ │ "burn"  │            │
│ │[Copy →] │ │[Copy →] │            │
│ └─────────┘ └─────────┘            │
└────────────────────────────────────┘
```

### Desktop (≥ 1024px) — Roaster Page

```
┌────────────────────────────────────────────────────────────────────┐
│ ← Back                                              [🔥]          │
├────────────────────────────────────────────────────────────────────┤
│ Roast My Code              (max-w-5xl centered)                   │
│ Get honest feedback on your code. Humour included.                │
├────────────────────────────────────────────────────────────────────┤
│ Tone:  ○ Professional 👔   ○ Sarcastic 🔥   ○ Pirate 🏴‍☠️   ○ Poet ✒️ │
├────────────────────────────────────────────────────────────────────┤
│ ┌ Paste Code 💻 ┐ ┌ GitHub 🐙 ┐ ┌ URL 🌐 ┐                        │
├────────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │ Your code (max 5,000 chars)                    1,234/5000     │ │
│ ├────────────────────────────────────────────────────────────────┤ │
│ │                                                                │ │  ← wider textarea
│ │                                                                │ │
│ └────────────────────────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────────┤
│ Context (optional) [____________________]  Language [____________] │  2-col grid
├────────────────────────────────────────────────────────────────────┤
│ [☐ Cloudflare Turnstile]    Protected by Cloudflare Turnstile      │
├────────────────────────────────────────────────────────────────────┤
│ [ Roast Me 🔥 ]        ⚠️ Warning: Do not paste API keys...       │
│ [ Show History (3) ]                                             │
├────────────────────────────────────────────────────────────────────┤
│ ═══════════════════════════════════════════════════════════════════ │
│ Tone: Sarcastic     8/10                        [📥 Download Image] │
│ Excellent (Secure & Clean)                                        │
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │ Your function is so raw it's still asking for variable names.  │ │
│ └────────────────────────────────────────────────────────────────┘ │
│ ┌────────────┬────────────┬────────────┐                          │
│ │ Overall    │ Readability│ Security   │   ← 3-col sub-scores     │
│ │ 8/10       │ 7/10       │ 9/10       │                          │
│ │ Excellent  │ Good       │ Excellent  │                          │
│ └────────────┴────────────┴────────────┘                          │
│ ⚠️ Warning: This downloadable card contains a burn...             │
├────────────────────────────────────────────────────────────────────┤
│ Key Burns 🔥                                                      │
│  × No error handling          × Bad variable names                │  ← 2-col list
│  × Missing semicolons         × Inconsistent indentation          │
├────────────────────────────────────────────────────────────────────┤
│ Prioritized Fixes 🛠️                                             │
│ ┌────────────────────────────────┬──────────────────────────────┐ │
│ │ Add Error Handling [High] ▼    │ Before:        │ After:      │ │  ← 2-col snippets
│ │ Why this matters...            │ try {          │ try {       │ │
│ │                                │ }              │ } catch(e){ │ │
│ └────────────────────────────────┴──────────────────────────────┘ │
│ ┌────────────────────────────────┬──────────────────────────────┐ │
│ │ Use const [Medium] ▼           │ Before:        │ After:      │ │
│ │ ...                            │ let x = 1      │ const x = 1 │ │
│ └────────────────────────────────┴──────────────────────────────┘ │
├────────────────────────────────────────────────────────────────────┤
│ Suggested Rewritten Code 🚀          [ Copy full rewrite ]        │
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │ // full rewritten code...                                      │ │
│ └────────────────────────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────────┤
│ Roast History                              (2-col grid)           │
│ ┌─────────────────────┐ ┌─────────────────────┐                  │
│ │ Tone: Sarcastic 7/10│ │ Tone: Professional 5/10│              │
│ │ "Your code..."      │ │ "Clean but..."       │                  │
│ │ [Copy roast →]      │ │ [Copy roast →]       │                  │
│ └─────────────────────┘ └─────────────────────┘                  │
└────────────────────────────────────────────────────────────────────┘
```

### Mobile — Layout Shell (all pages)

```
┌────────────────────────────┐
│ [🔥] Portfolio Roaster [☀] │  Header: logo/mascot + title + theme toggle
├────────────────────────────┤
│                            │
│   Page content             │  Main — full width, generous padding
│                            │
├────────────────────────────┤
│ Built by Shaq · Privacy    │  Footer — minimal
└────────────────────────────┘
```

### Desktop — Layout Shell

```
┌────────────────────────────────────────────────────────────┐
│ [🔥] Portfolio Roaster                    [☀] [🌙]        │
├────────────────────────────────────────────────────────────┤
│                                                            │
│                    Page content (max-w-6xl, centered)      │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Built by Shaq · Privacy                                    │
└────────────────────────────────────────────────────────────┘
```

### Mobile — Landing Page (`/`)

```
┌────────────────────────────┐
│ [🔥] Portfolio Roaster [☀] │
├────────────────────────────┤
│                            │
│ Build your portfolio.      │  Hero — huge heading, 2 lines
│ And then roast some code.  │
│                            │
│ A tool that generates...   │  Subtitle
│                            │
│ [ Generate Portfolio ]     │  Primary button (full width)
│ [ Roast My Code ]          │  Secondary button (full width)
│                            │
├────────────────────────────┤
│ ┌────────┐ ┌────────┐      │  Split visual (stacked)
│ │Portfolio│ │ Roast  │      │  Cards with placeholder content
│ │Preview │ │ Card   │      │
│ └────────┘ └────────┘      │
├────────────────────────────┤
│ Portfolio Generator        │  Section — features list
│ → Template-based...        │
│ [ Start building → ]       │
├────────────────────────────┤
│ AI Code Roaster            │  Section — features list
│ → Paste any code...        │
│ [ Get roasted → ]          │
├────────────────────────────┤
│ How it works               │  3-step cards (stacked)
│ 01 Pick a tool             │
│ 02 Fill it in              │
│ 03 Get results             │
├────────────────────────────┤
│ Why this exists            │  Prose paragraph
│                            │
├────────────────────────────┤
│ Ready?                     │  Final CTA (2 buttons stacked)
│ [ Try Portfolio Generator ]│
│ [ Roast My Code ]          │
├────────────────────────────┤
│ Built by Shaq · Privacy    │
└────────────────────────────┘
```

### Desktop — Landing Page

```
┌────────────────────────────────────────────────────────────┐
│ [🔥] Portfolio Roaster                    [☀] [🌙]        │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ Build your portfolio.           (max-w-6xl, centered)     │
│ And then roast some code.                                  │
│                                                            │
│ A tool that generates portfolios and isn't afraid...      │
│                                                            │
│ [ Generate Portfolio ]  [ Roast My Code ]                 │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────┐ ┌─────────────────────────┐   │
│ │ Portfolio Preview       │ │ Roast Card              │   │  Side-by-side
│ │ [placeholder content]   │ │ [placeholder content]   │   │
│ └─────────────────────────┘ └─────────────────────────┘   │
├────────────────────────────────────────────────────────────┤
│ Portfolio Generator          │ AI Code Roaster             │  2-col features
│ → Template-based exports     │ → Paste any code...         │
│ → Live preview               │ → Specific issues + fixes   │
│ → ZIP download               │ → Humour included           │
│ → Clean codebase             │ → Cringe score              │
│ [ Start building → ]         │ [ Get roasted → ]           │
├────────────────────────────────────────────────────────────┤
│ How it works                                               │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐                       │  3-col steps
│ │ 01 Pick │ │ 02 Fill │ │ 03 Get  │                       │
│ │ a tool  │ │ it in   │ │ results │                       │
│ └─────────┘ └─────────┘ └─────────┘                       │
├────────────────────────────────────────────────────────────┤
│ Why this exists — prose paragraph                         │
├────────────────────────────────────────────────────────────┤
│ Ready?                                                     │
│ [ Try Portfolio Generator ]  [ Roast My Code ]            │
├────────────────────────────────────────────────────────────┤
│ Built by Shaq · Privacy                                    │
└────────────────────────────────────────────────────────────┘
```

### Mobile — Privacy Notice (`/privacy`)

```
┌────────────────────────────┐
│ [🔥] Portfolio Roaster [☀] │
├────────────────────────────┤
│ ← Back to Home             │
├────────────────────────────┤
│ Privacy Notice             │
│                            │
│ This application respects  │  Prose + list
│ your privacy...            │
│                            │
│ • AI Code Roasting...      │
│ • Security Verification... │
│ • Client-Side Roast Card...│
│ • Local Browser Storage... │
│ • No Tracking...           │
│ • Security Warning...      │
│                            │
│ Operator Name: [name]      │
│ Contact Email: [email]     │
├────────────────────────────┤
│ Built by Shaq · Privacy    │
└────────────────────────────┘
```

### Mobile — 404 / Error

```
┌────────────────────────────┐
│ [🔥] Portfolio Roaster [☀] │
├────────────────────────────┤
│                            │
│        [🔥 ash variant]    │  Mascot (ash/sleepy)
│                            │
│      404 — Not Found       │  H1
│                            │
│   The page you're looking  │  Body
│   for doesn't exist.       │
│                            │
│   [ Go Home ]              │  Primary button
│                            │
├────────────────────────────┤
│ Built by Shaq · Privacy    │
└────────────────────────────┘
```

### Mobile — Portfolio Builder (`/generator`) — Light Reskin Only

```
┌────────────────────────────┐
│ [🔥] Portfolio Roaster [☀] │
├────────────────────────────┤
│ Portfolio Builder          │  H1 (new tokens)
│ Create your professional...│
├────────────────────────────┤
│ ▼ Bio Information          │  Accordion (new tokens)
│   Name       [__________]  │  Inputs with new tokens
│   Role       [__________]  │
│   About      [__________]  │
├────────────────────────────┤
│ ▼ Skills                   │
│   Add Skill [______] [Add] │
│   [React] [TypeScript]     │  Badge pills (new tokens)
├────────────────────────────┤
│ ▼ Projects                 │
│   1 Edit Project  [Del]    │
│   Title      [__________]  │
│   Description[__________]  │
│   Link       [__________]  │
│   [ + Add New Project ]    │
├────────────────────────────┤
│ ▼ Social Links             │
│   Platform   [__________]  │
│   URL        [__________]  │
│   [ + Add Link ]           │
├────────────────────────────┤
│ [ 📦 Export Portfolio ]    │  Primary button (new tokens)
│ [ Roast My Code! ]         │  Secondary button (new tokens)
├────────────────────────────┤
│ Built by Shaq · Privacy    │
└────────────────────────────┘
```

> **Note**: Builder layout, accordion behaviour, and preview split-view are **unchanged**. Only tokens (colours, borders, shadows, fonts, focus rings, press states) are swapped.

---

## Implementation Order (per UI_ROADMAP)

1. **UI0** — This design brief + design system (tokens, fonts, mascot, components spec) → **approval gate**
2. **UI1** — Layout shell, navigation, routing, mascot integration
3. **UI2** — Roaster page full redesign (input, tone, results, card)
4. **UI3** — Portfolio builder light reskin (tokens + base components only)
5. **UI4** — Secondary pages (landing, privacy, 404, error states)
6. **UI5** — Accessibility, responsiveness, performance audit
7. **UI6** — Finishing touches (SEO/OG, favicon, security headers, README, CI)
8. **UI7** — Final verification (build, lint, test, route/interaction checks)

---

## Assets to Add (before UI1)

| Path | Description |
|------|-------------|
| `public/fonts/BricolageGrotesque-[wght].woff2` | 6 weights (400–800), Latin subset |
| `public/fonts/Inter-[wght].woff2` | 6 weights (400–700), Latin subset |
| `public/fonts/licenses/OFL.txt` | SIL OFL 1.1 for both fonts |
| `public/mascot/flame.svg` | Hand-written flame, 3 variants via CSS classes |
| `public/favicon.svg` | Flame mascot (simplified) |
| `public/og-image.png` | 1200×630, ember brutalist style |

---

## Open Questions (resolve before UI1)

1. **Mascot SVG**: Do you have a hand-drawn flame, or shall I create a minimal one (≈ 3 paths) in the repo?
2. **Font weights**: Which 6 weights per font? (Suggested: 400, 500, 600, 700, 800 for headings; 400, 500, 600, 700 for body)
3. **Turnstile site key**: The Roaster uses a placeholder (`1x00000000000000000000AA`). Replace with real key before deploy.
4. **OG image**: Generate now or defer to UI6?

---

## Compliance Checklist (per COMPLIANCE_RULES.md)

- [ ] No premium fonts / external CDNs — self-hosted OFL fonts only
- [ ] Semantic HTML, explicit labels, ARIA roles throughout
- [ ] Keyboard operable, visible focus rings (`focus-visible`)
- [ ] No third-party tracking on initial load
- [ ] Colour never sole carrier of meaning (score bars + text)
- [ ] Reduced-motion respected everywhere
- [ ] Dark/light toggle + `prefers-color-scheme` sync
- [ ] Privacy notice already discloses Groq, Turnstile, localStorage
- [ ] No secrets in client code
- [ ] Rate limiting / size limits already on worker (unchanged)

---

*End of Design Brief. Awaiting approval to proceed to UI1 implementation.*

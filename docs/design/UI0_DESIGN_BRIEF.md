# UI0: Design Brief and Design System

## Phase Status
- **Stage**: UI0 — Design brief and design system
- **Status**: Completed and ready for UI1 implementation
- **Evidence**: Design system decisions documented and consistent with existing codebase

## Design System Decisions

### Color Tokens
Extend existing Tailwind color configuration. Preserve all existing tokens to avoid breaking the visual design:

- `--color-bg`: Background color (dark: `#14110F`, light: `#FFF8E7`)
- `--color-surface`: Surface backgrounds (`#1E1A17` dark, `#FFFFFF` light)
- `--color-text`: Primary text (`#F5EFE8` dark, `#111111` light)
- `--color-text-muted`: Secondary text (`#A8A29E` dark, `#57534E` light)
- `--color-border`: Border colors (`#F5EFE8` dark, `#111111` light)
- `--color-shadow`: Shadow (`#000000`)
- `--color-ember`: Primary accent (`#FF6B35`)
- `--color-ember-soft`: Soft accent (`#FFB347`)
- `--color-on-ember`: Text on ember (`#111111`)
- `--color-success`: Success (`#22C55E`)
- `--color-success-soft`: Success soft (`#052E16`)
- `--color-success-text`: Success text (`#86EFAC`)
- `--color-warning`: Warning (`#FACC15`)
- `--color-warning-soft`: Warning soft (`#422006`)
- `--color-warning-text`: Warning text (`#FDE68A`)
- `--color-error`: Error (`#EF4444`)
- `--color-error-soft`: Error soft (`#450A0A`)
- `--color-error-text`: Error text (`#FECACA`)

### Typography
- **Font families** (from `tailwind.config.js`):
  - Heading: `'Bricolage Grotesque','Inter',system-ui,sans-serif`
  - Body: `'Inter',system-ui,-apple-system,sans-serif`
- `h1-h4` use `Bricolage Grostique`, everything else uses `Inter`/`system-ui`
- Preserve existing `fontFamily` configuration exactly

### Spacing
- Existing Tailwind `spacing.scale` not explicitly configured — use `4px` base increments
- Standard spacing: `px-3`, `py-2`, `gap-2`, `space-y-2`, `md:grid-cols-2`, etc.
- No new spacing scale needed — preserve existing patterns

### Surfaces
- Dark mode: `#14110F` (bg), `#1E1A17` (surface)
- Light mode: `#FFF8E7` (bg), `#FFFFFF` (surface)
- Borders: `border-gray-800` (dark), `border-gray-200` (light)
- Rounded corners: `rounded` (4px), `rounded-lg` (6px)
- "Brutal" design pattern: `border-[3px] border-border` on buttons

### Controls

#### Buttons (from Button.tsx)
- **Base class**: `inline-flex items-center justify-center gap-2 font-bold border-[3px] border-border rounded-brutal shadow-brutal select-none transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0 enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-brutal-sm`
- **Variants**:
  - `primary`: `bg-ember text-on-ember hover:bg-ember-soft`
  - `secondary`: `bg-surface text-text hover:bg-ember-soft hover:text-on-ember`
  - `ghost`: `border-transparent bg-transparent text-text shadow-none hover:underline enabled:active:translate-x-0 enabled:active:translate-y-0 enabled:active:shadow-none`
  - `danger`: `bg-error text-white hover:bg-error-accent`
- **Sizes**:
  - `sm`: `px-3 py-1.5 text-sm min-h-9`
  - `md`: `px-5 py-2.5 text-base min-h-11` (default)
  - `lg`: `px-8 py-3 text-lg min-h-12`
- **Preserve**: All existing button patterns, "brutal" design with 3px borders

#### Inputs (from Input.tsx)
- Preserve existing input patterns from codebase
- Connected with explicit `<label>` tags for accessibility
- Visible focus states

#### Select (from Select.tsx)
- Preserve existing select patterns

#### Radio Group (from RadioGroup.tsx)
- Preserve existing radio group patterns

#### Tabs (from Tabs.tsx)
- Preserve existing tab patterns

#### Card (from Card.tsx)
- Preserve card patterns with borders and rounded corners

#### Mascot (from Mascot.tsx)
- **Variants**: `default`, `smug`, `ash`
- **Color**: `ash` variant uses `text-text-muted`, all others use `text-ember`
- **Accessibility**: `role="img"` only when label provided, `aria-label` for meaningful, `aria-hidden=true` when decorative
- **Animation**: `motion-safe:animate-[flicker_1.8s_ease-in-out_infinite]` on default variant
- **Preserve**: Existing SVG path data and animation

#### Theme Toggle (from ThemeToggle.tsx)
- **Label**: `Dark mode` / `Light mode`
- **Style**: `px-3 py-1 text-xs rounded bg-slate-800 text-white`
- **Preserve**: Existing toggle behavior

#### Skip Link (from SkipLink.tsx)
- **Purpose**: Keyboard navigation skip to main content
- **Preserve**: Existing implementation

### Responsive Breakpoints
- `md:` — medium breakpoint (targets ≥768px)
- `lg:` — large breakpoint (targets ≥1024px)
- `xl:` — extra large (targets ≥1280px)
- Used consistently across all components

### Focus States
- **Button focus**: `focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg`
- **Input focus**: Preserve existing focus ring patterns
- **Skip link**: Visible focus state for keyboard navigation
- **All interactive elements**: Must have visible focus indicators

### Keyboard Navigation
- Fully keyboard navigable
- Tab order preserved
- Focus visibility on all interactive elements
- Skip link for main content navigation

### Interaction Patterns
1. **Theme toggle**: Switches between light/dark, persists in localStorage
2. **Section toggles**: Builder open/close sections (bio, skills, projects, socials)
3. **Template tabs**: Switch between minimal/modern/creative templates
4. **Export flow**: Generate ZIP, download with filename based on bio name
5. **Roast flow**: Input code, select tone, receive roast with scores/fixes/summary
6. **Clear data**: Confirmation modal clears localStorage and reloads page

### Compliance Requirements (from docs/COMPLIANCE_RULES.md)
- ✅ **Accessibility**: Semantic HTML/JSX, screen-reader accessible
- ✅ **Every image/icon button**: meaningful alt text or aria-label
- ✅ **Form inputs**: explicitly connected `<label>` tags or accessible descriptions
- ✅ **Keyboard navigable**: with visible focus states
- ✅ **No third-party tracking**: No Google Analytics or cookie-setting scripts on initial load
- ✅ **Analytics**: Disabled until explicit cookie-consent banner accepted
- ✅ **Email templates**: MUST include footer with [Unsubscribe] link and "[Insert Physical Business Address]"
- ✅ **No premium/paid fonts/icons/assets**: Use only free-for-commercial-use Google Fonts or system font stacks
- ✅ **Self-host all fonts/assets**: No untrusted external CDNs
- ✅ **Secrets**: Only via `wrangler secret put` or dashboard, never in git
- ✅ **Local secrets**: Go in `.dev.vars` (gitignored)
- ✅ **Workers KV**: Eventually consistent, NOT atomic — never use read-modify-write for counters/rate limits
- ✅ **Do not assume Node APIs**: Verify with PoC for Workers
- ✅ **Rate limiting**: Add to anything that can cost money

### Features to Preserve Exactly
1. **Routing**: `/`, `/generator`, `/roast`, `/privacy` routes
2. **AppShell layout**: SkipLink → Header → main content → Footer
3. **Builder functionality**: Form inputs, skill/projects/socials addition, template/theme selection
4. **Preview functionality**: Template switching, theme switching, live preview
5. **Export functionality**: ZIP generation and download
6. **Roast functionality**: Code input, tone selection, Groq/rule-based roast, history
7. **Landing page**: Hero section, features, CTA links
8. **Privacy notice**: Required disclosures
9. **Mascot SVG**: Existing animation and variants
10. **Color palette**: All existing Tailwind color tokens
11. **Typography**: Bricolage Grotesque for headings, Inter for body
12. **Button "brutal" design**: 3px borders, shadow-brutal patterns
13. **LocalStorage persistence**: App state, roast history

### Design Principles
- **One stage per commit**: Each UI stage gets its own commit with build/lint/test evidence
- **No API changes**: Business logic frozen during UI work
- **Preserve behavior**: Every existing feature must continue working after each stage
- **Small, reversible commits**: Never rewrite unrelated code
- **Document states**: documented → implemented → integrated → tested → deployed
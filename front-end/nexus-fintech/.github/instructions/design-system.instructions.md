---
applyTo: "**/*.html,**/*.css,**/*.scss"
---

# Nexus AI — Design System

> Single source of visual truth for the Nexus AI platform.
> Apply these rules to EVERY file that contains HTML markup or styles.
> Never invent colors, fonts, spacing values, or component patterns outside of this document.

---

## 1. Brand Identity

- **Positioning:** Premium B2B fintech — serious, technical, trustworthy, and modern.
- **Visual aesthetic:** Dark-first, trader platform, data-dense, high contrast.
- **Visual tone:** Bold, direct, data-driven. Efficiency as aesthetic. No decorative noise.

---

## 2. Color Tokens

Declare these in `src/styles.scss` `:root`. **Never use raw hex values in component files.**

```scss
:root {
  // Backgrounds
  --color-bg-base:        #0A0D0F;   // main background — near black
  --color-bg-surface:     #111518;   // cards, panels
  --color-bg-elevated:    #181D21;   // dropdowns, modals, hover states
  --color-bg-overlay:     #1E2429;   // selected items, active rows

  // Brand — Nexus Green
  --color-brand-500:      #00C896;   // primary brand color
  --color-brand-400:      #00E5A8;   // hover / highlight
  --color-brand-300:      #33EDBA;   // glow, light gradients
  --color-brand-600:      #00A87E;   // pressed / active
  --color-brand-100:      #0A2E24;   // tinted brand bg (badges, chips)

  // Text
  --color-text-primary:   #F0F4F8;   // headings, body
  --color-text-secondary: #8A97A8;   // labels, captions
  --color-text-muted:     #4D5B6B;   // placeholders, disabled
  --color-text-inverse:   #0A0D0F;   // text on brand backgrounds

  // Borders
  --color-border-subtle:  rgba(255,255,255,0.06);
  --color-border-default: rgba(255,255,255,0.10);
  --color-border-strong:  rgba(255,255,255,0.18);
  --color-border-brand:   rgba(0,200,150,0.35);

  // Semantic
  --color-success:        #00C896;
  --color-warning:        #F5A623;
  --color-danger:         #E8445A;
  --color-info:           #3B9EFF;

  // Financial data
  --color-positive:       #00C896;   // gain, profit, growth
  --color-negative:       #E8445A;   // loss, drop
  --color-neutral:        #8A97A8;   // no change
}
```

### Color Usage Rules
- All backgrounds must be dark: `--color-bg-base` at root, `--color-bg-surface` in cards.
- `--color-brand-500` only for: primary CTAs, active nav links, data highlights, focus rings, positive badges.
- Text on brand backgrounds: always `--color-text-inverse`.
- Financial gains → `--color-positive`. Losses → `--color-negative`.

---

## 3. Typography

### Font Import (add to `index.html`)
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

```scss
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}
```

### Type Scale

| Token         | Size | Weight | Line-height | Usage                              |
|---------------|------|--------|-------------|------------------------------------|
| `--text-xs`   | 11px | 400    | 1.4         | tiny labels, tooltips              |
| `--text-sm`   | 13px | 400    | 1.5         | support text, captions             |
| `--text-base` | 15px | 400    | 1.6         | body copy, paragraphs              |
| `--text-md`   | 17px | 500    | 1.5         | field labels, subtitles            |
| `--text-lg`   | 20px | 600    | 1.4         | card titles, section headings      |
| `--text-xl`   | 24px | 700    | 1.3         | page titles, H2                    |
| `--text-2xl`  | 32px | 800    | 1.2         | hero headlines, H1                 |
| `--text-3xl`  | 48px | 800    | 1.1         | large display text                 |
| `--text-mono` | 14px | 500    | 1.5         | numbers, financial data, code      |

### Typography Rules
- All monetary and numeric values must use `--font-mono`.
- Minimum `font-weight` is 400 — never use 300 for UI text.
- `text-transform: uppercase` only on field labels, badges, status tags — never on headings or paragraphs.

---

## 4. Spacing

4px-based scale — only use these tokens, never arbitrary values:

```scss
:root {
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
}
```

---

## 5. Border Radius

```scss
:root {
  --radius-sm:   4px;   // inputs, small chips
  --radius-md:   8px;   // cards, buttons, badges
  --radius-lg:   12px;  // modals, panels, dropdowns
  --radius-xl:   16px;  // large cards, hero sections
  --radius-full: 999px; // pills, avatars, toggles
}
```

---

## 6. Shadows & Elevation

```scss
:root {
  --shadow-sm:    0 1px 2px rgba(0,0,0,0.4);
  --shadow-md:    0 4px 12px rgba(0,0,0,0.5);
  --shadow-lg:    0 8px 24px rgba(0,0,0,0.6);
  --shadow-brand: 0 0 20px rgba(0,200,150,0.2);    // brand glow on CTAs
  --shadow-focus: 0 0 0 3px rgba(0,200,150,0.25);  // focus ring
}
```

---

## 7. Motion

```scss
:root {
  --duration-fast:  100ms;
  --duration-base:  200ms;
  --duration-slow:  350ms;
  --ease-default:   cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:        cubic-bezier(0.4, 0, 1, 1);
  --ease-out:       cubic-bezier(0, 0, 0.2, 1);
}
```

- All hover transitions: `--duration-base` + `--ease-default`.
- Modal/panel entrance: `--duration-slow`, fade + `translateY(8px → 0)`.
- Never use `transition: all` — always specify individual properties.

---

## 8. Iconography

- Library: **Lucide Icons** — stroke-based, consistent line weight.
- Sizes: `16px` inline, `20px` in buttons, `24px` in navigation.
- Default color: `--color-text-secondary`. Active/brand: `--color-brand-500`.
- Never use filled or multicolor icons.

---

## 9. Component Patterns

### Navbar
```html
<nav class="navbar">
  <a class="navbar__brand" routerLink="/">Nexus<span>AI</span></a>
  <div class="navbar__links">
    <a class="navbar__link" routerLink="/about" routerLinkActive="active">About</a>
    <a class="navbar__link" routerLink="/contact" routerLinkActive="active">Contact</a>
  </div>
  <button class="btn-primary">Get Started</button>
</nav>
```
```scss
.navbar {
  position: fixed; top: 0; left: 0; right: 0; height: 60px;
  z-index: 1000;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 var(--space-8);
  background: var(--color-bg-base);
  border-bottom: 1px solid var(--color-border-subtle);
  backdrop-filter: blur(12px);

  &__brand {
    font-size: 18px; font-weight: 800; letter-spacing: -0.02em;
    color: var(--color-text-primary); text-decoration: none;
    span { color: var(--color-brand-500); }
  }

  &__link {
    padding: var(--space-2) var(--space-4);
    font-size: 14px; font-weight: 500;
    color: var(--color-text-secondary);
    border-radius: var(--radius-md); text-decoration: none;
    transition: color var(--duration-base), background var(--duration-base);
    &:hover { color: var(--color-text-primary); background: var(--color-bg-elevated); }
    &.active { color: var(--color-brand-500); background: var(--color-brand-100); }
  }
}
// Page body must have padding-top: 60px
```

### Buttons
```scss
.btn-primary {
  display: inline-flex; align-items: center; gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  background: var(--color-brand-500); color: var(--color-text-inverse);
  font-size: 14px; font-weight: 600; border: none;
  border-radius: var(--radius-md); cursor: pointer;
  transition: background var(--duration-base) var(--ease-default),
              box-shadow var(--duration-base) var(--ease-default),
              transform var(--duration-fast) var(--ease-default);
  &:hover { background: var(--color-brand-400); box-shadow: var(--shadow-brand); transform: translateY(-1px); }
  &:active { background: var(--color-brand-600); transform: translateY(0); }
  &:focus-visible { outline: none; box-shadow: var(--shadow-focus); }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
}

.btn-ghost {
  display: inline-flex; align-items: center; gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  background: transparent; color: var(--color-text-primary);
  font-size: 14px; font-weight: 500;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md); cursor: pointer;
  transition: border-color var(--duration-base), background var(--duration-base);
  &:hover { border-color: var(--color-border-strong); background: var(--color-bg-elevated); }
  &:focus-visible { outline: none; box-shadow: var(--shadow-focus); }
}
```

### Card
```scss
.card {
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: border-color var(--duration-base), background var(--duration-base);
  &:hover { border-color: var(--color-border-default); background: var(--color-bg-elevated); }
  &--brand {
    border-color: var(--color-border-brand);
    box-shadow: 0 0 0 1px var(--color-border-brand), inset 0 0 40px rgba(0,200,150,0.03);
  }
}
```

### Input & Form Group
```html
<div class="form-group">
  <label class="input-label" for="field">Field Name</label>
  <input class="input" id="field" type="text" placeholder="Placeholder">
  <span class="input-error">Validation error message</span>
</div>
```
```scss
.input-label {
  display: block; font-size: 12px; font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase;
  color: var(--color-text-secondary); margin-bottom: var(--space-2);
}

.input {
  width: 100%; background: var(--color-bg-base);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md); padding: var(--space-3) var(--space-4);
  font-size: 14px; color: var(--color-text-primary); outline: none;
  transition: border-color var(--duration-base), box-shadow var(--duration-base);
  &::placeholder { color: var(--color-text-muted); }
  &:hover { border-color: var(--color-border-strong); }
  &:focus { border-color: var(--color-brand-500); box-shadow: var(--shadow-focus); }
  &.is-invalid { border-color: var(--color-danger); box-shadow: 0 0 0 3px rgba(232,68,90,0.2); }
}

.input-error { font-size: 12px; color: var(--color-danger); margin-top: var(--space-1); }
```

### Badges
```scss
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 8px; border-radius: var(--radius-full);
  font-family: var(--font-mono); font-size: 11px; font-weight: 600;
  letter-spacing: 0.02em; text-transform: uppercase;

  &-positive { background: var(--color-brand-100); color: var(--color-brand-400); }
  &-negative { background: rgba(232,68,90,0.12); color: var(--color-danger); }
  &-neutral  { background: rgba(138,151,168,0.12); color: var(--color-text-secondary); }
  &-info     { background: rgba(59,158,255,0.12); color: var(--color-info); }
}
```

### Stat Card
```html
<div class="stat-card">
  <span class="stat-card__label">Assets under management</span>
  <span class="stat-card__value">R$42B+</span>
  <span class="stat-card__delta badge badge-positive">+12.4%</span>
</div>
```
```scss
.stat-card {
  background: var(--color-bg-surface); border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg); padding: var(--space-6);
  display: flex; flex-direction: column; gap: var(--space-2);

  &__label { font-size: 12px; font-weight: 500; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-text-secondary); }
  &__value { font-family: var(--font-mono); font-size: 28px; font-weight: 700; color: var(--color-text-primary); line-height: 1; }
}
```

### Table
```scss
.table-wrapper { border: 1px solid var(--color-border-subtle); border-radius: var(--radius-lg); overflow: hidden; }

.table {
  width: 100%; border-collapse: collapse; font-size: 14px;

  thead tr { background: var(--color-bg-elevated); border-bottom: 1px solid var(--color-border-default); }
  th { padding: var(--space-3) var(--space-4); font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-text-secondary); text-align: left; }

  tbody tr { background: var(--color-bg-surface); border-bottom: 1px solid var(--color-border-subtle); transition: background var(--duration-fast); }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--color-bg-overlay); }

  td { padding: var(--space-3) var(--space-4); color: var(--color-text-primary); }
  td.is-numeric { font-family: var(--font-mono); font-size: 13px; text-align: right; }
}
```

---

## 10. Layout

```scss
// Container
.container { width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 var(--space-6); }
@media (max-width: 768px) { .container { padding: 0 var(--space-4); } }

// Page content — compensates for 60px fixed navbar
.page-content {
  padding-top: calc(60px + var(--space-12));
  padding-bottom: var(--space-20);
}

// Sections
.section { padding: var(--space-20) 0; }
@media (max-width: 768px) { .section { padding: var(--space-12) 0; } }

// Section header
.section-tag { display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-brand-500); margin-bottom: var(--space-3); }
.section-title { font-size: clamp(24px, 3vw, 32px); font-weight: 800; color: var(--color-text-primary); letter-spacing: -0.02em; line-height: 1.2; margin-bottom: var(--space-3); }
.section-sub { font-size: 16px; color: var(--color-text-secondary); line-height: 1.6; max-width: 540px; }
```

### Common Grid Patterns

| Context             | Desktop   | Mobile    |
|---------------------|-----------|-----------|
| 2-col hero          | 6 / 6     | 1 column  |
| 3-col feature grid  | 4 / 4 / 4 | 1 column  |
| Form + info sidebar | 5 / 7     | 1 column  |
| Stats row (3 cards) | 4 / 4 / 4 | 2 columns |

---

## 11. Pre-delivery Checklist

Before submitting any HTML or SCSS file, verify:

- [ ] No raw hex values — only CSS custom properties?
- [ ] All numeric/monetary values use `var(--font-mono)`?
- [ ] All backgrounds are dark (`bg-base` or `bg-surface`)?
- [ ] Hover states use `bg-elevated` or `bg-overlay`?
- [ ] Focus styles use `var(--shadow-focus)`?
- [ ] All spacing uses `--space-*` tokens (multiples of 4px)?
- [ ] Icons are Lucide outline, sized 16 / 20 / 24px?
- [ ] No `transition: all` — only explicit properties?
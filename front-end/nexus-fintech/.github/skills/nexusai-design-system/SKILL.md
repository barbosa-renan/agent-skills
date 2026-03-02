---
name: nexusai-design-system
description: >
  Official design system for the Nexus AI fintech platform. Use this skill EVERY TIME you
  create, modify, or generate any component, page, screen, template, HTML, CSS, Angular
  component, button, card, form, table, navbar, modal, badge, icon, layout, or any visual
  element belonging to the Nexus AI application. This skill is the single source of visual
  truth for the organization: color palette, typography, spacing, components, layout patterns,
  and visual tone. Never generate any visual element for this product without consulting this
  document first. Apply the design system strictly — no color, font, size, or component
  may be invented outside of what is specified here. Trigger this skill whenever the user
  mentions building UI, adding a screen, styling a component, or asks how something should
  look in the Nexus AI app.
---

# Nexus AI — Design System v1.0

Official design system for the Nexus AI platform. Every component, page, or interface
generated must follow this document as the single source of visual truth.

> For full specifications, read the files in `references/`.
> See `references/components.md` for ready-to-use component patterns and CSS.
> See `references/layout.md` for grids, breakpoints, and page structure patterns.

---

## 1. Brand Identity

**Positioning:** Premium B2B fintech. Serious, technical, and trustworthy — yet modern and accessible.
**Visual reference:** Dark-first, trader platform aesthetic, data-dense, high contrast.
**Visual tone:** Bold, direct, data-driven. No decoration for decoration's sake. Efficiency as aesthetic.

---

## 2. Color Palette (Design Tokens)

### Base Colors — always use CSS variables, never raw hex values

```css
:root {
  /* Backgrounds */
  --color-bg-base:        #0A0D0F;   /* main background — near black */
  --color-bg-surface:     #111518;   /* cards, panels */
  --color-bg-elevated:    #181D21;   /* dropdowns, modals, hover states */
  --color-bg-overlay:     #1E2429;   /* selected items, active rows */

  /* Brand — Nexus Green (fintech-oriented, replaces red) */
  --color-brand-500:      #00C896;   /* primary brand color — vibrant fintech green */
  --color-brand-400:      #00E5A8;   /* hover / highlight */
  --color-brand-300:      #33EDBA;   /* glow effects, light gradients */
  --color-brand-600:      #00A87E;   /* pressed / active state */
  --color-brand-100:      #0A2E24;   /* tinted brand background (badges, chips) */

  /* Text */
  --color-text-primary:   #F0F4F8;   /* headings, main body text */
  --color-text-secondary: #8A97A8;   /* labels, descriptions, captions */
  --color-text-muted:     #4D5B6B;   /* placeholders, disabled text */
  --color-text-inverse:   #0A0D0F;   /* text on brand-colored backgrounds */

  /* Borders */
  --color-border-subtle:  rgba(255,255,255,0.06);
  --color-border-default: rgba(255,255,255,0.10);
  --color-border-strong:  rgba(255,255,255,0.18);
  --color-border-brand:   rgba(0,200,150,0.35);

  /* Semantic */
  --color-success:        #00C896;   /* same as brand in this product */
  --color-warning:        #F5A623;
  --color-danger:         #E8445A;
  --color-info:           #3B9EFF;

  /* Financial data */
  --color-positive:       #00C896;   /* gain, profit, upward movement */
  --color-negative:       #E8445A;   /* loss, drop, downward movement */
  --color-neutral:        #8A97A8;   /* no change, flat */
}
```

### Color Usage Rules
- **Never hardcode hex values in component CSS** — always use the tokens above.
- Backgrounds are always dark: `--color-bg-base` at root level, `--color-bg-surface` inside cards.
- The brand color `--color-brand-500` appears only in: primary CTAs, active nav links, data highlights, focus rings, positive status badges.
- Text placed on brand-colored backgrounds must use `--color-text-inverse` (near black).
- Financial data: gains/growth → `--color-positive`. Losses/drops → `--color-negative`.

---

## 3. Typography

### Font Stack (import in index.html)

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

```css
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}
```

### Type Scale

| Token         | Size | Weight | Line-height | Usage                               |
|---------------|------|--------|-------------|-------------------------------------|
| `--text-xs`   | 11px | 400    | 1.4         | tiny labels, tooltips               |
| `--text-sm`   | 13px | 400    | 1.5         | support text, captions              |
| `--text-base` | 15px | 400    | 1.6         | body copy, paragraphs               |
| `--text-md`   | 17px | 500    | 1.5         | field labels, subtitles             |
| `--text-lg`   | 20px | 600    | 1.4         | card titles, section headings       |
| `--text-xl`   | 24px | 700    | 1.3         | page titles, H2                     |
| `--text-2xl`  | 32px | 800    | 1.2         | hero headlines, H1                  |
| `--text-3xl`  | 48px | 800    | 1.1         | large display text (landing pages)  |
| `--text-mono` | 14px | 500    | 1.5         | numeric values, financial data, code|

### Typography Rules
- **All monetary and numeric values** must use `--font-mono` (e.g., R$ 42,000.00, +3.45%).
- No text should use `font-weight` below 400.
- Section headings: `--text-xl`, weight 700, `--color-text-primary`.
- Supporting text: `--text-sm`, `--color-text-secondary`.
- `text-transform: uppercase` is only allowed in: field labels, badges, status tags. Never in headings or paragraph text.

---

## 4. Spacing

4px-based scale:

```css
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

```css
:root {
  --radius-sm:   4px;   /* inputs, small chips */
  --radius-md:   8px;   /* cards, buttons, badges */
  --radius-lg:   12px;  /* modals, panels, dropdowns */
  --radius-xl:   16px;  /* large cards, hero sections */
  --radius-full: 999px; /* pills, avatars, toggles */
}
```

---

## 6. Shadows & Elevation

```css
:root {
  --shadow-sm:    0 1px 2px rgba(0,0,0,0.4);
  --shadow-md:    0 4px 12px rgba(0,0,0,0.5);
  --shadow-lg:    0 8px 24px rgba(0,0,0,0.6);
  --shadow-brand: 0 0 20px rgba(0,200,150,0.2);   /* brand glow on CTAs */
  --shadow-focus: 0 0 0 3px rgba(0,200,150,0.25); /* focus ring */
}
```

---

## 7. Quick Reference — Core Components

Read `references/components.md` for full CSS specifications. Summary:

| Component      | Key pattern                                                |
|----------------|------------------------------------------------------------|
| Primary Button | bg `brand-500`, text `text-inverse`, hover `brand-400`     |
| Ghost Button   | border `border-default`, text `text-primary`               |
| Card           | bg `bg-surface`, border `border-subtle`, radius `lg`       |
| Positive Badge | bg `brand-100`, text `brand-400`, mono font                |
| Negative Badge | tinted danger bg, text `danger`                            |
| Input          | bg `bg-base`, border `border-default`, focus brand ring    |
| Navbar         | bg `bg-base`, border-bottom `border-subtle`, height 60px   |
| Table          | header `bg-elevated`, rows `bg-surface`, hover `overlay`   |
| Stat Card      | value in `font-mono`, label in `text-secondary text-xs`    |

---

## 8. Quick Reference — Layout

Read `references/layout.md` for full details. Summary:

- Max container width: `1280px`, horizontal padding `24px`
- Grid: 12 columns, gap `24px`
- Navbar: `60px` fixed at top
- Breakpoints: `sm=640px`, `md=768px`, `lg=1024px`, `xl=1280px`
- Sidebar (when present): `240px` fixed on the left

---

## 9. Iconography

- Library: **Lucide Icons** (consistent, stroke-based line icons)
- Standard sizes: `16px` (inline), `20px` (buttons), `24px` (navigation)
- Default color: `--color-text-secondary`; active/brand icons: `--color-brand-500`
- Never use filled or multicolor icons — stroke/outline only

---

## 10. Motion

```css
:root {
  --duration-fast:  100ms;
  --duration-base:  200ms;
  --duration-slow:  350ms;
  --ease-default:   cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:        cubic-bezier(0.4, 0, 1, 1);
  --ease-out:       cubic-bezier(0, 0, 0.2, 1);
}
```

- All hover transitions: `--duration-base` with `--ease-default`
- Modal/panel entrance: `--duration-slow`, fade + translateY(8px → 0)
- Never use `transition: all` — always specify individual properties

---

## 11. Pre-delivery Checklist

Before delivering any component, verify:

- [ ] Only uses color tokens defined in this document?
- [ ] All numeric and monetary values use `font-mono`?
- [ ] Background is dark (`bg-base` or `bg-surface`)?
- [ ] Hover states use `bg-elevated` or `bg-overlay`?
- [ ] Focus outlines use `shadow-focus` (brand ring)?
- [ ] All spacing values are multiples of 4px?
- [ ] Icons are Lucide outline style, sized at 16/20/24px?
- [ ] No hardcoded hex colors anywhere in the CSS?

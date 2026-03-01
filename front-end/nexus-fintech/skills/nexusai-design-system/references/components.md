# Nexus AI — Components Reference

## Table of Contents
1. [Buttons](#buttons)
2. [Cards](#cards)
3. [Badges & Status](#badges--status)
4. [Inputs & Forms](#inputs--forms)
5. [Navbar](#navbar)
6. [Tables](#tables)
7. [Stat Cards](#stat-cards)
8. [Modals](#modals)
9. [Alerts & Notifications](#alerts--notifications)

---

## Buttons

### Primary (main CTA)
```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  background: var(--color-brand-500);
  color: var(--color-text-inverse);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.01em;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background var(--duration-base) var(--ease-default),
              box-shadow var(--duration-base) var(--ease-default),
              transform var(--duration-fast) var(--ease-default);
}
.btn-primary:hover {
  background: var(--color-brand-400);
  box-shadow: var(--shadow-brand);
  transform: translateY(-1px);
}
.btn-primary:active {
  background: var(--color-brand-600);
  transform: translateY(0);
}
.btn-primary:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}
```

### Ghost (secondary)
```css
.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  background: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: border-color var(--duration-base) var(--ease-default),
              background var(--duration-base) var(--ease-default);
}
.btn-ghost:hover {
  border-color: var(--color-border-strong);
  background: var(--color-bg-elevated);
}
.btn-ghost:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}
```

### Destructive
```css
.btn-danger {
  /* Same as btn-primary but uses --color-danger as background */
  background: var(--color-danger);
  color: #fff;
}
.btn-danger:hover {
  background: #FF5570;
  box-shadow: 0 0 20px rgba(232,68,90,0.3);
}
```

### Sizes
- `btn-sm`: padding `6px 12px`, font-size `12px`
- `btn-md` (default): padding `12px 24px`, font-size `14px`
- `btn-lg`: padding `14px 28px`, font-size `15px`

### Rules
- Maximum 1 primary button per section or form
- Button with icon: icon always on the left, size 16px
- Loading state: replace label with spinner + "Please wait..."
- Disabled state: `opacity: 0.4`, `cursor: not-allowed`

---

## Cards

### Base Card
```css
.card {
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: border-color var(--duration-base) var(--ease-default),
              background var(--duration-base) var(--ease-default);
}
.card:hover {
  border-color: var(--color-border-default);
  background: var(--color-bg-elevated);
}
```

### Brand-highlighted Card
```css
.card-brand {
  border-color: var(--color-border-brand);
  box-shadow: 0 0 0 1px var(--color-border-brand),
              inset 0 0 40px rgba(0,200,150,0.03);
}
```

### Feature Card (homepage grid)
```html
<div class="card card-feature">
  <div class="card-feature__icon"><!-- Lucide icon 24px --></div>
  <h3 class="card-feature__title">Feature Name</h3>
  <p class="card-feature__desc">Short description of the feature, up to 2 lines.</p>
</div>
```
```css
.card-feature__icon {
  width: 40px; height: 40px;
  border-radius: var(--radius-md);
  background: var(--color-brand-100);
  color: var(--color-brand-500);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: var(--space-4);
}
.card-feature__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}
.card-feature__desc {
  font-size: 13px;
  color: var(--color-text-secondary);
  line-height: 1.6;
}
```

---

## Badges & Status

### Status Badge (positive / negative / neutral)
```css
/* Base */
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 8px;
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

/* Positive (gain, profit, active) */
.badge-positive {
  background: var(--color-brand-100);
  color: var(--color-brand-400);
}

/* Negative (loss, drop) */
.badge-negative {
  background: rgba(232,68,90,0.12);
  color: var(--color-danger);
}

/* Neutral */
.badge-neutral {
  background: rgba(138,151,168,0.12);
  color: var(--color-text-secondary);
}

/* Informational (new, featured) */
.badge-info {
  background: rgba(59,158,255,0.12);
  color: var(--color-info);
}
```

### Category Pill (e.g., "Machine Learning", "Open Finance")
```css
.tag {
  padding: 4px 12px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border-default);
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: transparent;
}
.tag:hover {
  border-color: var(--color-border-brand);
  color: var(--color-brand-400);
}
```

---

## Inputs & Forms

### Standard Input
```css
.input {
  width: 100%;
  background: var(--color-bg-base);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 400;
  color: var(--color-text-primary);
  outline: none;
  transition: border-color var(--duration-base) var(--ease-default),
              box-shadow var(--duration-base) var(--ease-default);
}
.input::placeholder { color: var(--color-text-muted); }
.input:hover { border-color: var(--color-border-strong); }
.input:focus {
  border-color: var(--color-brand-500);
  box-shadow: var(--shadow-focus);
}
.input.is-invalid {
  border-color: var(--color-danger);
  box-shadow: 0 0 0 3px rgba(232,68,90,0.2);
}
```

### Field Label
```css
.input-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-2);
}
```

### Error Message
```css
.input-error {
  font-size: 12px;
  color: var(--color-danger);
  margin-top: var(--space-1);
}
```

### Select
- Same rules as the standard input. Add a custom arrow via `background-image` SVG using `var(--color-text-secondary)`.

### Textarea
- Same rules as the standard input. Set `min-height: 100px` and `resize: vertical`.

### Form Group (standard HTML structure)
```html
<div class="form-group">
  <label class="input-label" for="field-id">Field Name</label>
  <input class="input" id="field-id" type="text" placeholder="Placeholder text">
  <span class="input-error">Validation error message</span>
</div>
```

---

## Navbar

```css
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 60px;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-8);
  background: var(--color-bg-base);
  border-bottom: 1px solid var(--color-border-subtle);
  backdrop-filter: blur(12px);
}

.navbar__brand {
  font-family: var(--font-sans);
  font-size: 18px;
  font-weight: 800;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
  text-decoration: none;
}

.navbar__brand span { color: var(--color-brand-500); }

.navbar__links {
  display: flex; align-items: center; gap: var(--space-1);
}

.navbar__link {
  padding: var(--space-2) var(--space-4);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: color var(--duration-base), background var(--duration-base);
}
.navbar__link:hover {
  color: var(--color-text-primary);
  background: var(--color-bg-elevated);
}
.navbar__link.active {
  color: var(--color-brand-500);
  background: var(--color-brand-100);
}

/* The page body must have padding-top: 60px when the navbar is present */
```

---

## Tables

```css
.table-wrapper {
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.table thead tr {
  background: var(--color-bg-elevated);
  border-bottom: 1px solid var(--color-border-default);
}

.table th {
  padding: var(--space-3) var(--space-4);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  text-align: left;
}

.table tbody tr {
  background: var(--color-bg-surface);
  border-bottom: 1px solid var(--color-border-subtle);
  transition: background var(--duration-fast);
}
.table tbody tr:last-child { border-bottom: none; }
.table tbody tr:hover { background: var(--color-bg-overlay); }

.table td {
  padding: var(--space-3) var(--space-4);
  color: var(--color-text-primary);
}

/* Numeric / financial cells */
.table td.is-numeric {
  font-family: var(--font-mono);
  font-size: 13px;
  text-align: right;
}
```

---

## Stat Cards

For KPI metrics (e.g., the stats bar on the Home page).

```html
<div class="stat-card">
  <span class="stat-card__label">Assets under management</span>
  <span class="stat-card__value">R$42B+</span>
  <span class="stat-card__delta badge badge-positive">+12.4%</span>
</div>
```

```css
.stat-card {
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.stat-card__label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

.stat-card__value {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1;
}
```

---

## Modals

```css
.modal-backdrop {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: flex; align-items: center; justify-content: center;
}

.modal {
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-8);
  width: 100%;
  max-width: 520px;
  box-shadow: var(--shadow-lg);
  animation: modal-in var(--duration-slow) var(--ease-default);
}

@keyframes modal-in {
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

.modal__header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: var(--space-6);
}

.modal__title {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.modal__close {
  width: 32px; height: 32px;
  display: flex; align-items: center; justify-content: center;
  border-radius: var(--radius-md);
  border: none;
  background: transparent;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: background var(--duration-base), color var(--duration-base);
}
.modal__close:hover {
  background: var(--color-bg-overlay);
  color: var(--color-text-primary);
}
```

---

## Alerts & Notifications

```css
.alert {
  display: flex; align-items: flex-start; gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid;
  font-size: 14px;
  line-height: 1.5;
}

.alert-success {
  background: var(--color-brand-100);
  border-color: var(--color-border-brand);
  color: var(--color-brand-400);
}

.alert-error {
  background: rgba(232,68,90,0.08);
  border-color: rgba(232,68,90,0.3);
  color: var(--color-danger);
}

.alert-warning {
  background: rgba(245,166,35,0.08);
  border-color: rgba(245,166,35,0.3);
  color: var(--color-warning);
}

.alert-info {
  background: rgba(59,158,255,0.08);
  border-color: rgba(59,158,255,0.3);
  color: var(--color-info);
}
```

# Nexus AI — Layout & Grid Reference

## Breakpoints

```css
/* Mobile-first */
--bp-sm:  640px;   /* landscape mobile */
--bp-md:  768px;   /* tablet */
--bp-lg:  1024px;  /* laptop */
--bp-xl:  1280px;  /* desktop */
--bp-2xl: 1536px;  /* wide screen */
```

---

## Container

```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-6);  /* 24px horizontal padding */
}

@media (max-width: 768px) {
  .container { padding: 0 var(--space-4); }  /* 16px on mobile */
}
```

---

## 12-Column Grid

```css
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-6);  /* 24px */
}

@media (max-width: 768px) {
  .grid { gap: var(--space-4); }
}
```

---

## Common Column Patterns

| Context               | Desktop   | Mobile     |
|-----------------------|-----------|------------|
| 2-col hero            | 6 / 6     | 1 column   |
| 3-col feature grid    | 4 / 4 / 4 | 1 column   |
| 2-col feature grid    | 6 / 6     | 1 column   |
| Form + info sidebar   | 5 / 7     | 1 column   |
| Sidebar + content     | 3 / 9     | 1 column   |
| Stats row (3 cards)   | 4 / 4 / 4 | 2 columns  |

---

## Page Padding

```css
/* Compensates for the 60px fixed navbar */
.page-content {
  padding-top: calc(60px + var(--space-12));  /* 60 + 48 = 108px from top */
  padding-bottom: var(--space-20);            /* 80px at the bottom */
}

/* Mid-page sections */
.section {
  padding: var(--space-20) 0;  /* 80px vertical */
}

@media (max-width: 768px) {
  .page-content {
    padding-top: calc(60px + var(--space-8));
  }
  .section { padding: var(--space-12) 0; }
}
```

---

## Standard Page Structure

```html
<app-navbar></app-navbar>

<main class="page-content">

  <!-- Hero / opening section -->
  <section class="section section--hero">
    <div class="container">
      <!-- content -->
    </div>
  </section>

  <!-- Content sections -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Section label</span>
        <h2 class="section-title">Section Title</h2>
        <p class="section-sub">Optional subtitle.</p>
      </div>
      <!-- content -->
    </div>
  </section>

</main>

<app-footer></app-footer>
```

```css
.section-header {
  margin-bottom: var(--space-10);
}

.section-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-brand-500);
  margin-bottom: var(--space-3);
}

.section-title {
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 800;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: var(--space-3);
}

.section-sub {
  font-size: 16px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 540px;
}
```

---

## Footer

```css
.footer {
  border-top: 1px solid var(--color-border-subtle);
  padding: var(--space-8) 0;
  background: var(--color-bg-base);
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.footer__brand {
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 800;
  color: var(--color-text-primary);
}
.footer__brand span { color: var(--color-brand-500); }

.footer__copy {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.footer__legal {
  font-size: 12px;
  color: var(--color-text-muted);
}
```

---

## Section Divider

```css
.divider {
  height: 1px;
  background: var(--color-border-subtle);
  margin: var(--space-12) 0;
}
```

---

## Layout Rules

1. **Never** use `position: absolute` for page-level layout — reserve it for decorative effects only.
2. **Mobile-first**: always start with a single-column layout and expand with media queries.
3. The **60px navbar** must always be compensated with `padding-top` on `.page-content`.
4. Decorative background effects (dot grids, glows, gradients) must use `pointer-events: none` and either a negative `z-index` or `position: absolute` inside a `position: relative` container.
5. Never set `overflow: hidden` on the `<body>` — it breaks sticky and fixed positioning.

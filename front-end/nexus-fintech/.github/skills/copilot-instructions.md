# Nexus AI — Copilot Global Instructions

> The primary source of truth for this project is `AGENTS.md` in the repository root.
> Read it before acting on any task. The rules below are Copilot-specific extensions.

---

## Project Overview

**Product:** Nexus AI — B2B fintech platform powered by artificial intelligence for the Brazilian financial market.
**Stack:** Angular 19+ (standalone components), TypeScript, SCSS, Bootstrap 5 (structural only, no theming).
**Repository language:** TypeScript / HTML / SCSS.

---

## Instruction Files

This project uses scoped instruction files loaded automatically by Copilot via `applyTo`.
No manual reference is needed — Copilot loads them based on the file being edited.

| File | Scope | Purpose |
|---|---|---|
| `.github/instructions/design-system.instructions.md` | `**/*.html,**/*.css,**/*.scss` | Colors, typography, spacing, component patterns |

> To add a new skill, create `.github/instructions/<name>.instructions.md`
> with the appropriate `applyTo` glob and Copilot will load it automatically.

---

## Global Rules (apply to all files)

### Language
- All code, comments, variable names, and identifiers must be written in **English**.
- User-facing UI strings (labels, placeholders, error messages) are in **Brazilian Portuguese**.

### Angular Conventions
- Always use **standalone components** (`standalone: true`). Never use NgModules.
- Use `inject()` instead of constructor injection for all dependencies.
- Use `input()`, `output()`, and `model()` signals for component I/O — never `@Input()` / `@Output()`.
- Use `computed()` and `effect()` for reactive state — never direct subscriptions when a signal works.
- Lazy-load all routes via `loadComponent` in `app.routes.ts`.
- File naming: `kebab-case.component.ts`, `kebab-case.service.ts`, `kebab-case.pipe.ts`.

### TypeScript
- Always declare explicit return types on public methods and functions.
- No `any` — use `unknown` and narrow, or define a proper interface/type.
- Prefer `interface` over `type` for object shapes.
- All interfaces that represent API responses must be prefixed with `I` (e.g., `IUserProfile`).
- Use `readonly` on properties that should not be reassigned after initialization.

### SCSS / CSS
- Never write raw hex color values in component stylesheets — always use CSS custom properties defined in the design system (see `design-system.instructions.md`).
- Component styles go in the component's `.scss` file, never inline in the template.
- Global tokens and resets go in `src/styles.scss` only.
- Use BEM naming convention for component-specific class names: `.block__element--modifier`.

### Testing
- Every service and component must have a corresponding `.spec.ts` file.
- Use `TestBed.configureTestingModule` with `imports: [ComponentUnderTest]` for standalone components.
- Mock all HTTP calls with `HttpClientTestingModule` and `HttpTestingController`.

### Git & File Hygiene
- Never commit `console.log`, `debugger`, or `TODO` comments without a linked issue number.
- Keep files under 300 lines — split into smaller units if needed.
- One component, service, or pipe per file.

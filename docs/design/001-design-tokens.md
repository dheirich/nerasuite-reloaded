# NeraSuite — Design Tokens

**Version:** 1.0.0  
**Status:** Implemented  
**Date:** 2026-12-04  
**Milestone:** Sprint 01 — Project Foundation

## 1. Purpose

The NeraSuite design token system establishes a centralized, consistent and maintainable visual foundation for the application.

## 2. Primitive Tokens

| Token               | Value     |
| ------------------- | --------- |
| `--brand-obsidian`  | `#0A0A0A` |
| `--brand-graphite`  | `#18181B` |
| `--brand-off-white` | `#F4F2ED` |
| `--brand-lime`      | `#D4FF00` |

## 3. Semantic Tokens

| Token                 | Reference     | Purpose                 |
| --------------------- | ------------- | ----------------------- |
| `--background`        | Obsidian      | Application background  |
| `--foreground`        | Off-White     | Primary text            |
| `--surface`           | Graphite      | Component surfaces      |
| `--accent`            | Electric Lime | Visual emphasis         |
| `--accent-foreground` | Obsidian      | Text on accent surfaces |

## 4. Tailwind CSS Integration

The design tokens are exposed through the Tailwind CSS 4 `@theme inline` directive.

Available utility classes include:

- `bg-background`
- `text-foreground`
- `bg-surface`
- `bg-accent`
- `text-accent-foreground`

## 5. Design Principles

- Centralized color definitions.
- Semantic tokens instead of hardcoded component colors.
- Consistent dark visual identity.
- Separation of primitive and semantic tokens.
- Accessibility and maintainability as design objectives.

## 6. Implementation

**Source:** `app/globals.css`

**Temporary validation page:** `app/page.tsx`

The application currently uses a fixed dark theme, independent of operating system preferences.

## 7. Quality Assurance

- Visual validation on Windows and macOS: Passed.
- Prettier: Passed.
- ESLint: Passed.
- TypeScript: Passed.
- Production build on macOS ARM64: Passed.
- Heading hierarchy review: Passed.

## 8. Future Extensions

- Typography tokens.
- Spacing tokens.
- Border radius tokens.
- Animation and transition tokens.
- Interactive component states.
- Accessibility and contrast validation.

## 9. Current Limitations

Typography is not finalized. The validation page is temporary. Comprehensive automated accessibility and functional regression tests are pending.

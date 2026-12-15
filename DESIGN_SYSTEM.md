# DESIGN SYSTEM

A structured token and component reference for the portfolio interface.
All implementation must reference this document. No ad-hoc values.

--------------------------------------------------

## 1. Philosophy

  Minimal Interface. Maximum Information.
  Minimal Motion. Maximum Clarity.
  Premium Through Simplicity.

Every token exists to enforce consistency, not to add visual flair.

--------------------------------------------------

## 2. Color Tokens

Declared as CSS variables in `variables.css`.

  --color-bg              #080909
  --color-surface         #151515
  --color-surface-raised  #1C1C1C
  --color-divider         rgba(255,255,255,0.08)
  --color-divider-strong  rgba(255,255,255,0.15)

  --color-text-primary    #FFFFFF
  --color-text-secondary  #8A8A8A
  --color-text-muted      #555555

  --color-accent          #D13239
  --color-accent-dim      rgba(209,50,57,0.12)

Rules:
- Never hardcode color values in component files.
- Do not introduce new color tokens without documenting purpose here.
- Do not use accent color for decoration — only for semantic interaction signals.

--------------------------------------------------

## 3. Spacing System

Base unit: 4px. All spacing is a multiple of 4.

  --space-1     4px
  --space-2     8px
  --space-3     12px
  --space-4     16px
  --space-5     20px
  --space-6     24px
  --space-8     32px
  --space-10    40px
  --space-12    48px
  --space-16    64px
  --space-20    80px
  --space-24    96px

Section padding (horizontal):   --space-10 to --space-16
Section padding (vertical):     --space-16 to --space-24
Content max-width:               900px (centered)
Layout max-width:                1200px

--------------------------------------------------

## 4. Typography

Font: 'Inter', sans-serif (UI & body) + 'Cinzel', Georgia, serif (fixed section display headers only) — imported with display=swap.
Maximum two font families. Weight, scale, and serif-vs-sans tension create all hierarchy.

  Role            Size                    Weight    Line Height   Tracking
  ─────────────────────────────────────────────────────────────────────────
  Display         clamp(48px, 8vw, 80px)  700       1.1           -0.02em
  Title           24px–28px               600       1.25          -0.01em
  Section Title   18px–20px               600       1.3            0em
  Subtitle        15px–18px               400–500   1.4            0em
  Body            14px–16px               400       1.7            0em
  Caption         11px–13px               400       1.5            0.06em
  UI Label        12px–14px               500–600   1.0            0.08em

Rules:
- Paragraph max-width: 65ch. Never full-width body text.
- Uppercase reserved for captions and UI labels only.
- No italics in UI. Use weight contrast instead.

--------------------------------------------------

## 5. Divider System

  --divider-base    1px solid var(--color-divider)
  --divider-strong  1px solid var(--color-divider-strong)
  --divider-accent  1px solid var(--color-accent)

Usage:
- --divider-base    Internal component separators (card internals, list items)
- --divider-strong  Section-level horizontal rules
- --divider-accent  Active state marker (sidebar indicator, selected state)

Rules:
- Dividers are 1px only. Never thicker.
- Never combine a divider and margin/padding to create the same visual separation.
- Dividers do not animate.

--------------------------------------------------

## 6. UI Layer Hierarchy

  Layer 0     --color-bg              Page background
  Layer 1     --color-surface         Sidebar, cards, panels
  Layer 2     --color-surface-raised  Dropdowns, modals

- Layer 0 is never used as a card background.
- Layer 2 always sits above Layer 1 with a visible divider edge, not a shadow.
- Shadow max: 0 2px 12px rgba(0,0,0,0.4)

--------------------------------------------------

## 7. Components

### Section Header (Global Fixed)

  Position: fixed top-0, full-width
  Height: 40px
  Layout: [SECTION NAME] -------- [00 / 07]

- Text: uppercase, caption size, letter-spacing 0.10em
- No background. Optional: 1px divider bottom edge.
- Text cross-fades on section change (200ms). No position movement.

### Bottom HUD (Global Fixed)

  Position: fixed bottom-0, full-width
  Height: 36px
  Layout: ──────────────── [section label]

- 1px divider top edge.
- Section label: right-aligned, caption size.
- Read-only. No interaction.
- Text updates on scroll.

### Sidebar Navigation

  Width: 240px desktop / full-width mobile
  Trigger: explicit toggle only (never on hover)

- Items: plain text, left-aligned, UI label size.
- Active: 2px accent left border, full opacity.
- Inactive: 0.45 opacity.
- Hover: opacity 0.45 → 1.0 (120ms).
- No icon, no background fill, no hover card.

### Button — Primary

  Background: var(--color-accent)
  Text: var(--color-text-primary)
  Padding: 10px 24px
  Border: none
  Border-radius: 0px (sharp PGR geometry)
  Hover: opacity 0.85
  Active: opacity 0.70

### Button — Ghost

  Background: transparent
  Border: 1px solid var(--color-divider-strong)
  Text: var(--color-text-primary)
  Padding: 10px 24px
  Hover: border-color → var(--color-text-secondary)
  Active: opacity 0.70

Rules (both buttons):
- No shadow.
- No border-radius above 4px.
- Minimum touch target: 44×44px.

### Card

  Background: var(--color-surface)
  Border: var(--divider-base)
  Padding: var(--space-6) to var(--space-8)
  Border-radius: 2px–4px

  Hover: border-color → var(--color-divider-strong)
  No scale, no shadow increase, no glow.

### Tag / Badge

  Background: var(--color-surface-raised)
  Border: var(--divider-base)
  Text: var(--color-text-secondary), caption, uppercase
  Padding: 3px 8px
  Border-radius: 2px

--------------------------------------------------

## 8. Motion Tokens

  --duration-fast     120ms
  --duration-normal   200ms
  --duration-slow     280ms

  --ease-ui           ease
  --ease-enter        ease-out
  --ease-exit         ease-in

Default interactive transition:
  transition: opacity var(--duration-fast) var(--ease-ui);

- No transitions on layout properties unless structurally required.
- No color transitions unless the element is interactive.

--------------------------------------------------

## 9. Glass / Blur

Permitted on sidebar only:
  backdrop-filter: blur(12px);
  background: rgba(21, 21, 21, 0.85);

Forbidden on: cards, buttons, section backgrounds, any scrolling element.

--------------------------------------------------

## 10. Focus & Accessibility

  :focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }

- All interactive elements must have a visible focus state.
- ARIA labels required on icon-only buttons.
- Color alone must not convey state — pair with underline or shape change.

--------------------------------------------------

## 11. Responsive Breakpoints

  --bp-mobile     640px
  --bp-tablet     768px
  --bp-desktop    1024px
  --bp-wide       1280px

Mobile-first. Base styles for mobile. Add complexity via min-width queries.

--------------------------------------------------

## 12. File Responsibilities

  variables.css     All CSS custom properties
  style.css         Global resets, base HTML styles, layout scaffold
  components.css    All reusable UI components
  animations.css    Transition and keyframe definitions only
  responsive.css    Breakpoint overrides

No inline styles. No component-specific values undocumented in variables.css.
# PGR DESIGN LANGUAGE

A design language inspired by the interaction philosophy of modern AAA game landing pages.
Not their visual effects. Their discipline.

--------------------------------------------------

## 1. Design Philosophy

A premium interface does not announce itself.
It is felt through precision, restraint, and confidence.

The visual weight is carried by layout, composition, and typographic hierarchy —
not by glows, gradients, or constant motion.

The interface should feel handcrafted.
Every element has a reason to exist.
Nothing is decorative without purpose.

The reference is not a style. It is a philosophy:
- Show information with maximum clarity.
- Move only when the user causes it.
- Let silence between elements breathe.

--------------------------------------------------

## 2. Visual Hierarchy

Visual hierarchy is achieved through scale, spacing, and contrast alone.

Do not use color to create emphasis unless it carries semantic meaning.
Do not use shadows to create depth unless depth is required structurally.

Priority order:

  1. Layout — where things are placed
  2. Composition — how elements relate to each other
  3. Spacing — the silence between elements
  4. Typography — weight, size, tracking
  5. Color — accent and contrast
  6. Motion — the last resort

If a hierarchy cannot be read without motion or color, the layout is wrong.

--------------------------------------------------

## 3. Layout Composition

The layout is a grid. Respect it.

- Full-width sections with consistent horizontal padding.
- Content aligned to a fixed maximum width column.
- Vertical rhythm determined by a consistent spacing unit (base-8 or base-4).
- No orphaned elements. Every element belongs to a column or a row.

Section composition rules:

- Each section occupies the full viewport height on desktop (min-height: 100vh).
- Content within a section is centered vertically and anchored to a consistent x-axis.
- Sections do not bleed visually into each other. Use dividers or spacing — never both.
- The reading axis is left-aligned. Never centered for paragraph text.

--------------------------------------------------

## 4. Navigation Philosophy

Navigation is a tool, not a destination.

The sidebar is the primary navigation surface.
It is compact, overlay-based, and occupies minimal visual territory.

Navigation rules:

- The sidebar appears on user action (click or keyboard trigger). Never on hover.
- The sidebar closes on outside click, Escape key, or explicit close action.
- Navigation items are plain text. No icons unless they add semantic meaning.
- Active state is indicated by a single accent line or weight change — not a filled background.
- The sidebar does not animate unless it is opening or closing.

Section indicator:

- The current section is reflected in the sidebar and the bottom HUD.
- The indicator updates on scroll — not on click.

--------------------------------------------------

## 5. Section Header Philosophy

The section header is global and fixed.
It exists above all sections and does not scroll with content.

Rules:

- One line. Always horizontal.
- Contains: section name (left) and section index / total (right).
- Font is small, uppercase, tracked wide. It is informational, not decorative.
- No background blur on the header itself.
- No animation on header text unless the section changes.
- On section change: the header text cross-fades in under 200ms. No movement.
- The header does not rerender the layout. It is a single fixed element that receives new text.

--------------------------------------------------

## 6. Bottom HUD Philosophy

The bottom HUD is a thin, fixed strip at the bottom of the viewport.

It conveys:
- Current section progress or index.
- Optional: a decorative divider line that extends full-width.

Rules:

- Height is fixed. Content is never taller than one line of caption text.
- No interaction required. It is read-only.
- It does not animate independently. If the section changes, a text swap occurs in-place.
- No background color. It sits on top of the content layer using a subtle overlay if needed.

--------------------------------------------------

## 7. Motion Philosophy

Motion is a response, never an invitation.

Default state: no animation.
Motion occurs only in response to a direct user action.

Permitted motions:

| Trigger              | Motion                               | Duration     |
|----------------------|--------------------------------------|--------------|
| Sidebar open         | Translate X from off-screen          | 280ms ease   |
| Sidebar close        | Translate X back off-screen          | 220ms ease   |
| Section scroll       | Section indicator text swap          | 200ms fade   |
| Hover on link/button | Opacity or underline shift           | 120ms ease   |
| Modal / overlay open | Fade in                              | 180ms ease   |

Forbidden motions:

- Looping animations.
- Scroll-triggered element entrances (fade-in-on-scroll).
- Parallax on any layer.
- Pulsing or breathing effects.
- Any animation that runs without user input.

Easing preference: `ease` or `ease-out`. Never `linear` for UI transitions.

--------------------------------------------------

## 8. Interaction Philosophy

The interface responds to intent, not proximity.

Hover:
- Hover states are subtle. A slight opacity change or a single-pixel underline.
- No scale transforms on hover. No glow. No background color fill.
- Hover feedback must complete within 120ms.

Click / Tap:
- Immediate visual feedback. No delay.
- On active state: slight opacity decrease (0.7) or accent color shift.
- No ripple effects.

Scroll:
- Content does not animate on scroll.
- The scroll position updates the section indicator and bottom HUD only.
- Scroll snapping is optional — if used, it must be smooth and never interrupt the user.

Keyboard:
- All interactive elements must be keyboard-accessible.
- Focus states must be visible. Use accent color outline — not browser default.
- Tab order follows document source order.

--------------------------------------------------

## 9. Typography

Typography is the primary design element. Treat it accordingly.

Font roles:

| Role          | Usage                                 | Weight     | Size Range     |
|---------------|---------------------------------------|------------|----------------|
| Display       | Hero name, large headlines            | 700        | 48–80px        |
| Title         | Section names, card titles            | 600        | 20–28px        |
| Subtitle      | Supporting labels, roles              | 400–500    | 14–18px        |
| Body          | Paragraph content                     | 400        | 14–16px        |
| Caption       | Metadata, counters, HUD text          | 400        | 11–13px        |
| UI Label      | Navigation, buttons, tags             | 500–600    | 12–14px        |

Rules:

- Line height for body: 1.6–1.8.
- Line height for display/title: 1.1–1.3.
- Letter spacing for captions and UI labels: 0.08–0.12em.
- Never use more than two font families. Prefer a single variable font.
- Paragraph text: max-width 65ch. Never full-width.
- Use optical size adjustments for large display text where available.

--------------------------------------------------

## 10. Color Usage

Color is a tool for communication, not decoration.

Palette:

| Role             | Value                      | Usage                                      |
|------------------|----------------------------|--------------------------------------------|
| Background       | #080909                    | Page base layer (PGR obsidian void)        |
| Surface          | #151515                    | Card and sidebar background                |
| Divider          | rgba(255,255,255,0.08)     | Horizontal rules, separators               |
| Primary Text     | #FFFFFF                    | Headlines, active states                   |
| Secondary Text   | #8A8A8A                    | Body, labels, metadata                     |
| Muted Text       | #555555                    | Disabled states, placeholders              |
| Accent           | #D13239                    | Links, active indicators, focus rings      |
| Accent Dim       | rgba(209,50,57,0.15)       | Hover backgrounds, selection surfaces      |

Rules:

- Do not introduce new colors without a documented purpose.
- Do not use accent color for decorative purposes.
- Do not use white at full opacity on surfaces. Use 0.87–0.95 alpha.
- Background overlays use rgba(0,0,0,0.5–0.7). Never white overlays.
- Gradients are forbidden unless used as a subtle directional vignette on a background image.

--------------------------------------------------

## 11. Performance Philosophy

Performance is a design value.

Desktop:

- All assets loaded at full resolution.
- CSS effects (box-shadow, filter) used sparingly.
- No backdrop-filter on elements that reflow frequently.
- Font loading must not block rendering. Use `font-display: swap`.

Mobile:

- Disable or simplify animations that require GPU composite layers.
- Reduce box-shadow complexity.
- Remove backdrop-filter entirely on low-end targets.
- All touch targets minimum 44×44px.
- No hover-only interactions. Every hover state must have a tap equivalent.

General:

- JavaScript animation is a last resort. CSS transitions preferred.
- requestAnimationFrame only for scroll-linked UI updates (HUD, indicator).
- No third-party animation libraries unless weight is under 10KB gzipped.

--------------------------------------------------

## 12. Mobile Philosophy

Mobile is not a degraded version. It is a focused version.

The same visual language applies:
- Same colors.
- Same typography scale (adjusted for viewport).
- Same layout logic — single column.
- Same interaction philosophy — respond only to intent.

What changes:

- Sidebar becomes a full-width bottom sheet or full-screen overlay.
- Bottom HUD may be hidden or reduced to a single dot indicator.
- Section header remains visible but may reduce in font size.
- Touch targets are generously sized.
- Scroll snapping is softer on mobile — it assists, never forces.

What does not change:

- No looping animations.
- No unsolicited motion.
- Accent color, dividers, and typographic hierarchy remain identical.

--------------------------------------------------

## 13. Forbidden Design Patterns

These patterns are explicitly prohibited.

| Pattern                        | Reason                                              |
|-------------------------------|------------------------------------------------------|
| Scroll-triggered fade-ins      | Creates visual noise, delays information             |
| Glowing borders or text        | Decorative without purpose, expensive to render      |
| Pulsing / breathing elements   | Distracting, unsolicited motion                      |
| Parallax backgrounds           | Performance cost, motion sickness risk               |
| Animated section backgrounds   | Competes with content                                |
| Auto-rotating carousels        | Forces pacing on the user                            |
| Heavy glassmorphism            | Expensive backdrop-filter, visual clutter            |
| Full-screen loading screens    | Introduces unnecessary delay                         |
| Floating animated particles    | No informational value, high rendering cost          |
| Typography animations on load  | Delays content legibility                            |
| Color-heavy gradient overlays  | Violates palette discipline                          |
| Icon-only navigation           | Reduces accessibility and clarity                    |

--------------------------------------------------

## 14. Final Design Goals

When every element is in place, the interface should feel like:

- A surface that was designed, not generated.
- A system that is calm at rest and precise in response.
- A portfolio that communicates skill through its own existence.

A visitor should be able to navigate the entire site:
- Without reading instructions.
- Without hovering over anything to understand what it does.
- Without waiting for an animation to finish before seeing content.

The goal is not to impress through effects.
The goal is to command attention through discipline.

--------------------------------------------------

## 15. Empirical Reference Benchmark (pgr.kurogame.net)

Verified directly via Chrome DevTools against all 7 live sections (`#Home` through `#Features`):

- **Color Discipline**: ~90% obsidian monochrome (`#080909` / `#000000` + `#FFFFFF` + `1px` hairlines at `rgba(255,255,255,0.15–0.5)`) pierced sparingly by Punishing crimson (`#D13239` / `#ED1212`) for active indicators and telemetry only.
- **Typography Tension**: High-contrast editorial serif (`Cinzel` in this portfolio) for fixed section display titles paired with a sterile technical sans (`Inter`) for navigation, body, and telemetry — strictly within the 2-font-family limit.
- **Sharp Geometry (`0px`)**: Zero rounded corners on structural panels, buttons, tags, and frames (`border-radius: 0px`), keeping circular radii strictly for indicator dots.
- **Runtime Lightness**:
  - `backdrop-filter: blur()` count = **0** (flat dark alpha surfaces `rgba(8,9,9,0.85–0.96)` instead of GPU blur).
  - Zero WebGL/Three.js/GSAP; animations strictly GPU-composited (`transform`, `opacity`).
  - Off-screen/idle JS loops and media paused automatically; total DOM kept lean (< 900 nodes).
- **Asset Advantage Over Reference**: Official PGR CDN serves uncompressed multi-MB PNGs (`17–75 MB` transfer). This portfolio beats that by using pure CSS grids/dividers and compressed WebP images with `loading="lazy"` to stay well under `1 MB` total transfer.
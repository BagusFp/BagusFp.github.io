# INTERACTION SYSTEM

Defines all interaction behavior for the portfolio interface.
Implementation must match this specification exactly.
No interaction is added without a corresponding rule in this document.

--------------------------------------------------

## 1. Scroll Behavior

Scroll is the primary navigation method.

Rules:

- Content does not animate on scroll.
- No fade-in-on-scroll. No slide-in-on-scroll. No stagger on scroll.
- The scroll position drives two side-effects only:
    1. Section indicator text in the fixed header.
    2. Section label in the bottom HUD.
- Both updates use IntersectionObserver with a threshold of 0.5.
- No debounce delay on the indicator update — it must feel immediate.
- Scroll position is never manipulated programmatically except on navigation click.

On navigation click:
- Scroll smoothly to the target section using scrollIntoView({ behavior: 'smooth' }).
- Close the sidebar before scrolling begins.
- Do not use JS-based scroll easing — defer to browser smooth-scroll.

--------------------------------------------------

## 2. Section Snap

Section snapping is optional. If enabled:

- Use CSS scroll-snap-type: y mandatory on the scroll container.
- Each section uses scroll-snap-align: start.
- Snap must never interrupt user-initiated scroll momentum.
- On mobile: use scroll-snap-type: y proximity to be less aggressive.

When to enable:
- Only if sections are full-viewport-height and content does not overflow.
- If any section overflows its viewport, disable snap globally.

--------------------------------------------------

## 3. Sidebar Behavior

The sidebar is the primary navigation surface.

Opening:
- Trigger: click on the toggle button only.
- Animation: translateX from off-screen to visible (280ms ease-out).
- Overlay: backdrop fades in simultaneously (180ms, rgba(0,0,0,0.5)).
- Focus: trap focus inside the sidebar while open.

Closing:
- Trigger: click outside, Escape key, close button, or nav item click.
- Animation: translateX back off-screen (220ms ease-in).
- Overlay: fades out (150ms).
- Focus: return to the element that opened the sidebar.

Rules:
- The sidebar never opens on hover.
- The sidebar never animates unless it is opening or closing.
- While closed, the sidebar is off-screen — never partially visible.
- The sidebar overlays content. It does not push or shift the layout.

--------------------------------------------------

## 4. Section Header Behavior

The section header is a single global element that persists across all sections.

Behavior:
- On page load: displays the name of the first visible section.
- On scroll past a section boundary: updates to the new section name.
- Update transition: opacity cross-fade in 200ms total.
    Fade out: 80ms
    Text swap: at 0 opacity
    Fade in: 120ms
- The element does not move. Only its text content changes.
- The section index counter updates simultaneously.

Rules:
- No slide or translate animations on the header.
- The header is not interactive. It has no click target.
- The header is always visible. It does not hide on scroll.

--------------------------------------------------

## 5. Bottom HUD Behavior

The bottom HUD is a passive status strip.

Behavior:
- Displays the current section label.
- Updates simultaneously with the section header.
- Transition: identical cross-fade (200ms).

Rules:
- No interaction. No click handler.
- No independent animation.
- On mobile: may reduce to a dot or progress indicator.

--------------------------------------------------

## 6. Hover Philosophy

Hover is subtle feedback, not animation.

Permitted hover states:

  Element            Change                                   Duration
  ─────────────────────────────────────────────────────────────────────
  Nav item           opacity 0.45 to 1.0                      120ms
  Button (ghost)     border-color shift                        120ms
  Card               border-color to --color-divider-strong    120ms
  Link               underline appears                         80ms
  Tag                border-color to --color-divider-strong    80ms

Forbidden:
- No scale transforms on hover.
- No box-shadow increase on hover.
- No glow or filter changes.
- No background fill appearing from transparent.
- No position changes (translateY lift).
- Hover states must fully reverse when cursor leaves.

--------------------------------------------------

## 7. Animation Philosophy

Animation is a response to user intent. Never decorative.

Trigger hierarchy:
  1. Explicit action (click, keyboard) — always animate.
  2. Scroll past section boundary — indicator update only.
  3. Hover — minimal, fast, reversible.
  4. Page load — no animation. Content visible immediately.

Keyframe usage:
- Keyframes defined in animations.css only.
- Permitted: sidebar enter/exit, overlay enter/exit, text cross-fade.
- Forbidden: page load animations, card appearance, content entry.

Duration guidelines:
  Instant feedback (button press):      80ms or less
  State changes (hover, focus):         120ms
  Panel transitions (sidebar, modal):   200ms–280ms
  Maximum for any UI transition:        300ms

--------------------------------------------------

## 8. Mobile Interaction

Mobile follows the same philosophy with fewer rendering resources.

Differences:
- Hover states do not exist. Tap provides equivalent feedback.
- Tap feedback: opacity decrease on press (0.7), immediate release.
- Sidebar becomes full-width overlay.
- Bottom HUD may collapse to a minimal indicator.
- Section snapping uses proximity instead of mandatory.
- All touch targets: minimum 44x44px.

Forbidden on mobile:
- backdrop-filter on frequently-updated elements.
- CSS animations on scroll without requestAnimationFrame.
- Hover-only states with no touch equivalent.
- Interactions requiring precise cursor positioning.

--------------------------------------------------

## 9. Accessibility Interaction

Keyboard:
- All interactive elements reachable via Tab.
- Tab order follows document source order.
- Sidebar items are reachable via Tab only while sidebar is open.
- Escape closes the sidebar from any focused element inside it.

Focus:
- Focus ring: 2px solid var(--color-accent), offset 3px.
- Use :focus-visible — keyboard users see ring, mouse users do not.
- Never suppress focus ring without a visible replacement.

Screen readers:
- Section header updates: aria-live="polite" on the text element.
- Bottom HUD: aria-hidden="true" (decorative).
- Sidebar: role="navigation", aria-label="Main navigation".
- Toggle button: aria-expanded reflects open/closed state.
- Icon-only buttons: aria-label required.

Motion sensitivity:
- All transitions and keyframes wrapped in prefers-reduced-motion: reduce.
- Sidebar opens instantly (no animation) when reduced motion is active.
- Cross-fades become instant opacity switches.

--------------------------------------------------

## 10. Performance Rules

CSS:
- Animate only transform and opacity (GPU composited).
- Never animate: width, height, top, left, padding, margin, font-size.
- Never use filter on elements that update on scroll.
- backdrop-filter on sidebar only.

JavaScript:
- IntersectionObserver for all section tracking.
- requestAnimationFrame for scroll-linked DOM updates.
- No animation libraries unless under 10KB gzipped.
- Event listeners passive where possible: { passive: true }.

Loading:
- font-display: swap on all font faces.
- loading="lazy" on below-fold images.
- No render-blocking CSS after the initial stylesheet.

Mobile performance:
- Disable backdrop-filter on screens under 768px.
- Reduce or remove box-shadow on mobile.
- Avoid layout recalculation during scroll.
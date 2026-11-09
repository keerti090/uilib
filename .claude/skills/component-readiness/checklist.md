# Component Market-Readiness Checklist

Run per component (Angular + Storybook). A component isn't "done" until every applicable box is checked or marked N/A with a reason.

## 1. Accessibility (WCAG 2.2 AA)
- [ ] Uses the correct native element first (button, a, input, dialog). ARIA only where native semantics fall short.
- [ ] Fully operable by keyboard: logical Tab order; Enter/Space/Esc/Arrow keys follow the WAI-ARIA Authoring Practices pattern for that widget.
- [ ] Visible focus indicator with at least 3:1 contrast against adjacent colors; focus never hidden behind sticky headers or overlays (2.4.11).
- [ ] Text contrast at least 4.5:1 (3:1 for large text); UI boundaries, icons and state indicators at least 3:1.
- [ ] Touch/click target at least 24x24px (WCAG 2.2 minimum); aim for 44px on touch.
- [ ] Every control has an accessible name, role and state (aria-expanded, aria-selected, aria-invalid, aria-busy, aria-disabled).
- [ ] Dynamic changes are announced (aria-live, role=status/alert): toasts, validation errors, loading states.
- [ ] Modals, drawers and popovers trap focus, restore focus on close and close on Esc.
- [ ] Form fields have visible labels, programmatic association, linked help and error text (aria-describedby); no placeholder-only labels.
- [ ] Color is never the only signal (error, success, status, chart series).
- [ ] Works at 200% text zoom and 400% page zoom (320px reflow) with no clipping or horizontal scroll.
- [ ] Respects prefers-reduced-motion; no auto-playing motion longer than 5s without a pause control.
- [ ] Works in Windows High Contrast / forced-colors mode.
- [ ] Screen reader checked in VoiceOver plus one of NVDA/JAWS (not just axe).
- [ ] Drag-and-drop has a non-drag alternative (2.5.7); authentication has no cognitive-test dependence (3.3.8).

## 2. Responsive and Layout
- [ ] Verified at 320, 375, 768, 1024, 1440 and 1920px.
- [ ] Uses container queries or fluid layout instead of viewport-only breakpoints, so it adapts wherever it's placed.
- [ ] Defined behavior for narrow containers: wrap, truncate with tooltip, collapse to overflow menu, or stack.
- [ ] Long content handled: long words, long labels, 100-character names and huge numbers don't break layout.
- [ ] Touch and pointer both work: hover-only behavior has a tap/focus equivalent.
- [ ] No fixed widths or heights that block content growth.
- [ ] Safe-area and landscape orientation handled for mobile.
- [ ] Tables and data-heavy components have a defined small-screen strategy (scroll, card view, column priority).

## 3. States and Variants
- [ ] Default, hover, focus, focus-visible, active/pressed, disabled, read-only, loading, error, success, empty and selected.
- [ ] Skeleton/loading state, plus error and retry state for async components.
- [ ] Empty, one-item, many-item and overflow data states.
- [ ] Sizes and densities (sm/md/lg, compact) consistent across components.
- [ ] Disabled uses aria-disabled where focusability matters; the disabled reason is discoverable.
- [ ] Controlled and uncontrolled usage both work (Angular: reactive forms, template-driven forms, ControlValueAccessor).

## 4. Tokens, Theming and Scalability
- [ ] Zero hard-coded colors, spacing, radii, shadows, font sizes or z-index values; everything uses design tokens (semantic over raw).
- [ ] Light and dark themes verified, with contrast re-checked in each.
- [ ] Supports brand/white-label theming without editing component code (CSS custom properties).
- [ ] Spacing, sizing and typography follow the agreed scale and pairing rules.
- [ ] Composition over configuration: slots/content projection instead of 20 boolean inputs.
- [ ] Input API is small, consistently named and typed (strict types, sensible defaults, no any).
- [ ] Documented extension path (custom templates, host classes) that doesn't require forking.
- [ ] Stateless where possible; business logic kept out of the component.
- [ ] Consistent with sibling components (same prop names for size, variant, disabled, loading).

## 5. Internationalization
- [ ] No hard-coded strings; labels and aria-labels are inputs or i18n keys.
- [ ] RTL verified using logical CSS properties (margin-inline-start, not margin-left); directional icons mirrored.
- [ ] Layout survives text expansion of 30-40% (German) and CJK/tall scripts.
- [ ] Dates, numbers, currency and plurals use Intl/locale-aware formatting.

## 6. Performance
- [ ] OnPush change detection (or signals); track/trackBy on lists; no work inside getters or templates.
- [ ] Tree-shakeable standalone export with no unnecessary dependencies; bundle size noted.
- [ ] Large lists use virtual scroll or pagination.
- [ ] No layout shift from images, icons or fonts (reserve space).
- [ ] Animations use transform/opacity only.
- [ ] Event listeners, observers and subscriptions cleaned up (takeUntilDestroyed, DestroyRef).
- [ ] Debounce/throttle on search, resize and scroll handlers.

## 7. Cross-Browser and Platform
- [ ] Verified on latest Chrome, Safari, Firefox and Edge, plus iOS Safari and Android Chrome.
- [ ] Safari quirks checked (date inputs, 100vh, sticky, backdrop-filter).
- [ ] Print styles, where relevant.
- [ ] SSR and hydration-safe, if applicable (no unguarded window/document).

## 8. Quality and Testing
- [ ] Storybook a11y addon (axe) reports zero violations on every story.
- [ ] Interaction tests via Storybook play functions for keyboard, click, error and edge flows.
- [ ] Unit tests cover logic and the public API.
- [ ] Visual regression (Chromatic or similar) covers all states, both themes, mobile and desktop viewports.
- [ ] Lint and type checks pass in strict mode.
- [ ] Fails gracefully on bad or missing inputs.
- [ ] Security: no unsafe innerHTML, user content sanitized, rel=noopener on external links.

## 9. Storybook Documentation
- [ ] Autodocs page with a one-line purpose, when to use it, and when not to.
- [ ] Controls-driven playground story plus dedicated stories for every variant, state and size.
- [ ] Each prop, output and slot documented with type, default and description.
- [ ] Accessibility notes: keyboard map, ARIA pattern used, screen reader behavior.
- [ ] Do/Don't examples and content guidelines (label length, tone, capitalization).
- [ ] Real-world composition examples (inside a form, a table, a modal).
- [ ] Responsive and theme stories (dark, RTL, narrow container) using viewport and globals toolbars.
- [ ] Copy-paste usage snippet and import path.
- [ ] Design link (Figma) and link to related tokens.

## 10. Release and Governance
- [ ] Semantic versioning with a changelog entry; breaking changes have a migration note.
- [ ] Deprecation path for renamed or removed props.
- [ ] Status label in Storybook (Alpha / Beta / Stable / Deprecated).
- [ ] Design, engineering and accessibility sign-off.
- [ ] Used in at least one real product screen (ION) before being tagged Stable.
- [ ] Ownership noted: who maintains it and where to file issues.

## Definition of Done gate
Tag a component Stable only when sections 1, 3, 4, 8 and 9 are 100% complete, and sections 2, 5, 6, 7 and 10 are complete or explicitly N/A.

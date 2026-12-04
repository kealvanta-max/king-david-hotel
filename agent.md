# UI/UX working rules

These rules guide new and changed interfaces. MUST and NEVER are requirements; SHOULD is a strong default. Apply them alongside WCAG 2.2 and WAI-ARIA Authoring Practices; verify with real users and assistive technology. Do not use deceptive urgency, fabricated proof, or manipulative patterns. Never represent illustration or stock as verified property photography.

## Interactions

### Keyboard
- MUST support full keyboard operation per the [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/), with visible, unobscured `:focus-visible` rings and `:focus-within` for groups. Sticky and fixed elements must not obscure focus.
- MUST move, contain and restore focus as appropriate to the pattern. NEVER remove an outline without a visible replacement.

### Targets and input
- MUST provide targets of at least 24px, 44px on mobile; expand the hit area when the visual control is smaller.
- MUST use at least 16px input font size on mobile, `touch-action: manipulation`, and preserve browser zoom. NEVER set `user-scalable=no` or `maximum-scale=1`.
- SHOULD set a deliberate `-webkit-tap-highlight-color`.

### Forms
- MUST preserve values and focus through hydration; allow paste and free typing, including incomplete values. Validate after entry; allow incomplete submission to surface errors.
- MUST keep submit enabled until a request starts, then disable it with a spinner while retaining its label. Enter submits a focused input; Cmd/Ctrl+Enter submits from a textarea when applicable.
- MUST put errors by their fields, announce updates politely, and focus the first error on submit. Give controls meaningful `name`, `autocomplete`, appropriate `type` and `inputmode`; disable spellcheck for email, codes and usernames where appropriate.
- SHOULD use example placeholders ending in `…`. MUST trim trailing text-expansion spaces, allow password managers and pasted 2FA codes, and make the label and checkbox/radio a shared hit target.
- MUST warn about unsaved changes before navigation where changes would otherwise be lost.

### State and navigation
- MUST reflect shareable filters, tabs, pagination and expanded panels in the URL and restore scroll on Back/Forward. MUST use links for navigation, preserving modified clicks. NEVER use a clickable div for navigation.

### Feedback and touch
- SHOULD use optimistic UI with reconciliation and rollback or Undo. MUST confirm destructive actions or provide Undo, and use polite `aria-live` for toasts and validation. SHOULD use `…` for loading and actions opening a follow-up.
- MUST make touch targets generous and affordances clear; delay the first tooltip, with subsequent peers instant. MUST contain overscroll in dialogs and drawers.
- SHOULD restrict page-level `overscroll-behavior: none` to fine pointers if needed; test hybrid devices and preserve coarse-pointer pull-to-refresh.
- MUST disable selection and make dragged elements inert during drag. Every nonessential gesture needs a tap/click and keyboard alternative. If it looks clickable, it MUST be clickable.
- SHOULD autofocus only a single primary desktop input, rarely on mobile.

## Animation
- MUST honor reduced motion; prefer CSS, then Web Animations API, then JS libraries. Animate `transform` and `opacity`, not layout properties. NEVER use `transition: all`.
- SHOULD use motion only for meaning or deliberate delight and choose easing appropriate to distance and trigger. MUST make animation interruptible and input-driven; autoplay only muted nonessential loops, and offer pause/stop/hide for autoplay motion lasting over five seconds alongside other content.
- MUST set a physically appropriate `transform-origin`; apply SVG transforms to a `<g>` with `transform-box: fill-box`.

## Layout
- MUST align deliberately to a grid, baseline or edge; SHOULD optically adjust alignment and balance icon/text lockups. Test mobile, laptop and ultrawide, including 50% zoom.
- MUST respect `env(safe-area-inset-*)` and prevent accidental overflow. SHOULD use flex/grid rather than JS layout measurement.

## Content and accessibility
- MUST provide context-specific page titles, a skip link, hierarchical headings, heading `scroll-margin-top`, accessible names, accurate labels and native semantics before ARIA. Decorative elements are hidden from assistive technology; icon-only controls need descriptive labels.
- MUST design empty, sparse, dense and error states with a next step; skeletons must match final content. SHOULD use inline help before tooltips, curly quotes and balanced headings.
- MUST use tabular numerals for comparisons, redundant status cues beyond color, `…` rather than `...`, locale-aware dates/numbers with `Intl`, and nonbreaking spaces where appropriate. SHOULD mark brand names, code and identifiers `translate="no"`.
- MUST make media keyboard-operable and provide captions, transcripts or descriptions as appropriate; hide decorative media from assistive technology.
- MUST handle empty, short and very long user content, using wrapping, truncation or line clamping as appropriate; flex children that truncate need `min-width: 0`.

## Performance
- MUST measure reliably without skewing extensions, profile CPU/network throttling, track unnecessary React re-renders, batch layout reads/writes, and target mutation responses under 500ms. SHOULD test Safari and iOS Low Power Mode.
- SHOULD prefer uncontrolled inputs where appropriate; controlled input updates must remain cheap. MUST virtualize lists over 50 items, preload above-fold images, lazy-load the rest and reserve dimensions to prevent CLS.
- SHOULD preconnect to necessary asset CDNs and preload critical fonts with `font-display: swap`. Prefer muted inline video to animated GIF, with still/reduced-motion alternatives; nonessential short loops should include a Safari-compatible H.264 MP4 source and fallback.

## Theming and hydration
- MUST set `color-scheme: dark` on dark-themed HTML and explicit text/background colors for native selects. SHOULD match `theme-color` and browser UI to the page background.
- MUST pair controlled input `value` with `onChange` or use `defaultValue`. SHOULD guard date/time rendering against hydration mismatch.

## Design
- SHOULD use layered ambient/direct shadows, crisp semitransparent borders, concentric nested radii, and colors/shadows harmonious with their backgrounds. Avoid dark-gradient banding where relevant.
- MUST make charts accessible to color-blind users and meet contrast requirements; consider APCA in addition to WCAG, not as a substitute for required WCAG conformance. Hover, active and focus states MUST remain distinguishable and increase contrast.

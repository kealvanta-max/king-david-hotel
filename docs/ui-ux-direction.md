# King David UI/UX direction

## Design intent

King David is a guesthouse and gathering place, not a generic luxury product. The public experience should feel calm, generous and locally grounded; staff interfaces should prioritize clarity and speed. The primary customer task is to explore a stay or start an event enquiry. The preview must always explain that it does not make a real reservation or take a real payment. Create memorable moments through composition, typography, language and a sense of welcome—not false scarcity, invented social proof, hidden fees or addictive patterns.

### Visual system for the first pass

- **Color:** deep forest `#173e33`, dark forest `#123329`, ivory `#faf9f5`, soft sage `#e4ebe0`, muted natural gold `#a48750`.
- **Type:** existing self-hosted Cormorant Garamond for expressive display; DM Sans for readable navigation, form controls and body copy. The contrast between expressive and functional type is deliberate.
- **Layout:** split welcome with illustration and clear actions; a visible planning section; distinct stay and gathering pathways; a short explanation of the journey; a direct closing invitation. Responsive grids collapse to a single column.
- **Art direction:** generated editorial garden illustration and existing botanical artwork are explicitly labelled as illustrations, not property photographs. Replace them with verified, permission-cleared photographs of the actual rooms and event spaces when available. Do not imply that the illustrated courtyard is the actual property.
- **Interactions:** preserve standard links, accessible native controls, keyboard navigation, reduced motion, honest preview messages and clear next steps. The mobile navigation closes with Escape and restores focus.

## Research and application

- [Nielsen Norman Group: Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) uses hotel booking as an example: related choices should be easy to compare, while irrelevant later-stage information should be deferred. Applied here by keeping dates and guests together and directing into the existing enquiry flow; do not collect payment details on the homepage.
- [Nielsen Norman Group: Trustworthiness in Web Design](https://www.nngroup.com/articles/trustworthy-design/) emphasizes upfront disclosure and relevant details. Applied by stating the demo limitations beside the planning form and marking illustrative imagery. Verified rates, taxes, policies, photographs and contact details remain essential before a real launch.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) adds focus-not-obscured, target-size and dragging-alternative criteria. Use native controls and visible focus, test keyboard interactions and avoid gesture-only features. Automated scans cannot establish complete conformance.
- The installed UI UX Pro Max search returned hospitality typography suggestions, but also a generic carousel, Apple-style glass and blue palette. Those were rejected as a poor fit for this place and its existing identity. Its form and keyboard guidance reinforced preserving input, clear labels and visible focus. The web design guidelines and frontend-design skills informed the hierarchy, motion restraint and content honesty.

## Verification and next work

The first pass concentrates on the homepage and shared mobile navigation; it is not a complete redesign of every guest or staff screen. The automated Playwright suite covers routes, a sample of WCAG checks, booking and staff workflows, home-search deep-linking and 320px mobile navigation. Manual screen-reader tests, keyboard walkthroughs on all journeys, 200–400% zoom, Safari/iOS low-power, slow-network and real-device testing remain necessary. Contrast needs further visual and assistive-technology review, especially where legacy screens use small text; APCA can inform decisions but does not replace WCAG contrast requirements.

Next prioritize: verified property imagery and factual content; a focused booking-form error and unsaved-change audit; mobile readability and touch-target improvements across all public and staff routes; accessible staff tables and dense states; content review with the owner; user testing with guests and reception staff in realistic network conditions. No award, conversion or accessibility outcome is guaranteed without validation.

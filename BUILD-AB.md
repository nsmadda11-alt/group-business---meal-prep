# Review 3 — Build A/B: Local Weekly Meal-Prep Service

## Team Members & Contributions
- **Noel Madda (`@nsmadda11-alt`):** Built shared meal dataset and whitelisted `localStorage` persistence (`app-data.js`), built Version A (`version-a.html` — Curated Plan-First flow), set up `index.html` and GitHub Pages deployment, and cross-reviewed Version B (`version-b.html`).
- **Sebastian (`@DcearingApple`):** Built Version B (`version-b.html` — Filter-First A-La-Carte menu with dietary filter chips, native `<dialog>` ingredient modal, and sticky 5-meal bundle counter), ran accessibility/mobile checks, and cross-reviewed Version A (`version-a.html`).

---

## Live Links & Repository Setup
- **Main Landing Page:** https://nsmadda11-alt.github.io/group-business---meal-prep/
- **Version A (Curated Plan-First):** https://nsmadda11-alt.github.io/group-business---meal-prep/version-a.html
- **Version B (Filter-First A-La-Carte):** https://nsmadda11-alt.github.io/group-business---meal-prep/version-b.html
- **Repository Structure:** Both `version-a.html` and `version-b.html` share `app-data.js` for the 6-item meal catalog, `$12.00` unit pricing, `15%` 5-meal bundle discount, and whitelisted `localStorage` persistence (`selectedMealIds`, `fulfillmentMode`, `firstName`, `pickupWindow`, `demoReference`). Both pages include a visible Demo Service Notice banner.

---

## Plan & Accessibility Check Results
- **`localStorage` Reload Persistence:** Passed on both Version A and Version B — saving a 5-meal demo quote and reloading the page in the same browser restores the selected meals, fulfillment mode, name, and demo confirmation reference.
- **Privacy Whitelist Check:** Passed — only whitelisted non-sensitive quote fields are stored in `localStorage`.
- **Keyboard & Native Modal Focus Check:** Passed — all filter buttons, meal add buttons, and native `<dialog>` ingredient modal controls are reachable via `Tab` and close cleanly with `Esc` or the Close button.
- **Mobile (`375px`) Layout Check:** Passed — cards wrap cleanly with no horizontal scrolling, and the sticky bundle tracker in Version B stays readable above the bottom padding.

---

## Uncoached Peer Test & Launch Decision
- **Peer Tester:** [Peer First Name] (student outside our group, tested without coaching)
- **What Happened in Version A:** [e.g., Picked High-Protein lane immediately and finished selecting 5 meals in under 30 seconds; liked the clear 1–2–3 step order.]
- **What Happened in Version B:** [e.g., Tested Dairy-Free and Nut-Free filter chips and opened the Ingredients modal before adding 5 meals; liked seeing all meals and the sticky 15% bundle discount bar.]
- **Version Chosen to Launch:** **[Version A / Version B]**
- **Why:** [e.g., We chose Version B because allergen-conscious customers could combine multiple dietary filters, inspect ingredients in one click, and clearly track progress toward the 15% 5-meal bundle discount — or Version A if your tester preferred the faster guided lane flow.]

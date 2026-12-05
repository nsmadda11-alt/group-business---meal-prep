# Plan — Five-Meal Weekly Prep Box

**Status:** Step 2 is in progress with a partner. This update records planning checks only; it does not edit implementation files.
**Research:** [Research](Research)
**Customer requirement:** [Align on the customer requirement](align%20on%20the%20customer%20requirement%201)

## Customer, task, and finished screen

**Primary customer:** Alex, the research's *unvalidated* Routine Macro-Tracker hypothesis: a student-athlete/gym-goer who wants meals that support a protein goal and a quick weekly ordering task. This is a persona hypothesis, not an interviewed customer. Use the research's 40g protein-per-meal target only as a sample task constraint, not a verified nutrition claim.

**Exact task:** Before the weekly cutoff, build and save a five-meal weekly prep box, choose pickup or delivery, and review the saved confirmation.

**Finished screen:** A demo confirmation summary showing:

- The five selected meal names.
- Combined calories, protein, carbohydrates, and fat, calculated from the sample menu data.
- Sample-price subtotal, the five-meal discount unlocked, and sample total.
- Pickup or delivery selection.
- First name or nickname and the selected pickup window for the quote.
- A generated `DEMO-...` confirmation reference ID.
- A clear notice that this is a browser-only quote: no payment was taken and no real order, pickup, or delivery was created.

Real meal prices, discount amount, and weekly cutoff time are not established in the research. The JSON settings will use clearly labeled **Sample price**, **Sample discount**, and **Sample day/time** values. Treat them as demo fixtures, not real pricing, offers, or deadlines.

## Two paths to the same task

| Path | Flow | Exact tools | Trade-off |
|---|---|---|---|
| **A — Curated plan-first** | Choose a five-meal box and the High-Protein lane first; choose five eligible meals from the narrowed menu; choose pickup or delivery; save before the displayed demo cutoff. | HTML5 controls for box size, lane, fulfillment, and save; CSS3; vanilla JavaScript for filtering, five-item validation, macro/price totals, discount, cutoff check, and confirmation; a client-side JSON menu/settings dataset; `localStorage` for the saved box and demo reference ID. | More guided and quicker to scan, but less flexible than combining several filters. |
| **B — Filter-first a-la-carte** | Browse the weekly menu; use the researched multi-select dietary/macro filters and ingredient details; add five meals to the live box; choose pickup or delivery; save before the displayed demo cutoff. | HTML5 checkbox/filter controls, meal cards, ingredient disclosures, and fulfillment controls; CSS3; vanilla JavaScript for filtering, selection, live macros/pricing, discount, cutoff check, and confirmation; the same client-side JSON dataset and `localStorage` schema as Path A. | More flexible and transparent, but increases choice and needs careful interaction cues. |

Both paths complete the same five-meal task and lead to the same confirmation screen. **Decision recorded by Sebastian Hernandez on 2026-12-05:** keep both as small clickable alternatives so the trade-off can be compared. AI review of the research favors B for macro/allergen visibility but notes the choice-overload risk; revision: keep the dataset small, cap the box at five, and avoid additional plan tiers or account/checkout features.

## Build boundary for two implementers

- One responsive GitHub Pages site, one sample weekly menu dataset, and two short flows that share the same summary component.
- Use a small fixed dataset (for example, six sample meals) with meal ID, name, ingredients/tags, calories, protein, carbohydrates, fat, and a clearly marked sample price. Configure clearly labeled sample five-meal discount and sample cutoff day/time values in the same JSON file; do not present any of them as the business's real offer.
- Validate exactly five distinct meals before saving. Apply the discount only at five; compute combined macros and total from the selected JSON records.
- `localStorage` key: `weeklyMealBoxQuote`. Store only selected meal IDs, fulfillment mode, first name/nickname, pickup window, demo reference ID, and saved timestamp. Derive macros and totals from the JSON menu when restoring; do not persist calculated or sensitive data. On reload, read and validate `localStorage.getItem("weeklyMealBoxQuote")`.
- The quote form's only personal fields are first name/nickname and pickup window. Do not collect passwords, payment-card numbers, street addresses, or medical records. Dietary filters remain in memory and are not persisted. Render user-provided text with `textContent`, never `innerHTML`.
- Provide a **Clear Saved Quote** button that calls `localStorage.removeItem('weeklyMealBoxQuote')` and clears the displayed quote. Explain that browser storage is local to this browser and may remain on shared devices until cleared.
- Explicitly exclude real payment processing, a backend/database, user accounts/passwords, actual order submission, fulfillment logistics, and analytics. No real-world order or quote request is transmitted.

## User stories and acceptance results

1. **Use the curated path**
   - Steps: Choose a five-meal box, select the High-Protein lane, choose five sample meals, and choose pickup or delivery.
   - Expected: Only qualifying sample meals are shown; the five-item count and totals update; saving before the demo cutoff shows the shared confirmation.
2. **Use the filter-first path**
   - Steps: Open the menu, apply dietary/macro filters, inspect ingredients, select five meals, and choose pickup or delivery.
   - Expected: Filters affect the visible sample menu; the live box counter and combined macros update; saving before the demo cutoff shows the same confirmation format.
3. **Review the saved confirmation**
   - Steps: Save five meals and inspect the confirmation screen.
   - Expected: It lists five meals, combined macros, demo subtotal/discount/total, fulfillment mode, first name/nickname, pickup window, and a `DEMO-...` reference ID; it clearly says no payment or real order occurred.
4. **Reload and clear**
   - Steps: Reload the same browser, revisit the saved box, then use Clear saved box.
   - Expected: The quote restores from `weeklyMealBoxQuote`; Clear Saved Quote removes that key and returns to the menu.

## Team contributions and independent review

The feature scope is designed for two implementers; the other teammates can perform independent validation and review. Assignments below are proposed contributions, not work already completed. Each task has a different reviewer.

| Person | GitHub username | Planned contribution | Reviewer |
|---|---|---|---|
| Thomas Vivas | [@thomasvivas](https://github.com/thomasvivas) | Core implementer: own coding and website implementation for both paths and their shared confirmation. | Sebastian Hernandez |
| Sebastian Hernandez | [@DecearingApple](https://github.com/DecearingApple) | Core implementer: own design, research synthesis, and test planning/execution; review the coded experience against the customer task. | Thomas Vivas |
| Collin Castillo | [@cic7-collab](https://github.com/cic7-collab) | Independently test keyboard access and phone-width behavior; record observations and retests. | Noah Madda |
| Noah Madda | [@nsmadda11-alt](https://github.com/nsmadda11-alt) | Review sample-data labels, cutoff/discount clarity, privacy/storage behavior, and whether the demo avoids implying a real order. | Collin Castillo |

### Real-peer task echo

Noah Madda explained the task on 2026-12-05. This is a real teammate response reported by Sebastian Hernandez.

- Peer’s explanation: **“The task is to deliver weekly meals to customers for either pickup or delivery.”**
- How it shaped the plan: The research describes both pickup and local delivery, so the exact task now explicitly includes choosing pickup or delivery before saving. The confirmation remains a demo-only saved box, not a promise that fulfillment occurs.

## Existing GitHub feedback reviewed with AI

- [Issue #1 — “Adjacents”](https://github.com/nsmadda11-alt/group-business---meal-prep/issues/1) asks whether the adjacent references are suitable. It is open and has no comments. Keep Factor, Trifecta, and Chipotle labeled as adjacent interaction references, explain how each differs from the local service, and investigate a closer local comparator later. Before closing it, ask the reviewer to retry; if waiting, record the request and contact Professor Williams.
- [Issue #2 — “Is it worth it?”](https://github.com/nsmadda11-alt/group-business---meal-prep/issues/2) asks about profitability. Its existing comment proposes estimating meal costs and willingness to pay; it is by @DecearingApple, so it is a team research prompt, not independent peer feedback. Investigate costs separately; treat all menu prices and the unlocked discount here as demo data until verified. Before closing it, ask the reviewer to retry; if waiting, record the request and contact Professor Williams.
- In the future code PR, link relevant issue numbers, summarize the investigation/fix, and ask the reviewer to retry before closing the issue. No code PR or reviewer retry has happened yet.

## Step 3 — AI decisions, checks, privacy, and measurement

Review these decisions one at a time. The plan records the AI suggestion and the revision to use; the team must read and confirm them before writing or requesting code.

1. **Quote storage:** AI suggestion: persist the entire quote form so it can be restored. **Revision:** whitelist only meal IDs, fulfillment mode, first name/nickname, pickup window, demo reference ID, and timestamp in `weeklyMealBoxQuote`; derive macros/totals from the JSON dataset and keep dietary filters in memory only. Clear with the specified `localStorage.removeItem` call.
2. **Keyboard behavior:** AI suggestion: use custom controls and manage their focus manually. **Revision:** prefer native buttons, checkboxes, and a native modal dialog for ingredient details; test that keyboard focus stays in the modal while open and returns to its trigger after close. Do not add a custom focus trap unless the native dialog is replaced.

### Keyboard check

Verify every filter chip, ingredient drawer/modal toggle, **+ Add Meal**, and **Save Box** control is reachable using Tab and Shift+Tab and operable with Enter and Space. Check a clear `:focus-visible` outline. When ingredient details open as a modal, verify focus enters and stays inside it, then returns to the opening control on close.

### Phone check

At a 375px viewport, use Chrome DevTools and an actual smartphone. Verify menu cards stack in one column, the sticky “3 of 5 meals” bar does not cover buttons, every filter/add button is at least 44×44 CSS px, and the page has no horizontal scrolling.

### Protecting private data

This GitHub Pages prototype is client-side only. Collect no passwords, payment-card numbers, street addresses, or medical records. For the quote, collect only a first name/nickname and pickup window as personal fields. Use `textContent` for user-provided text—never `innerHTML`. Provide **Clear Saved Quote** and ensure it calls `localStorage.removeItem('weeklyMealBoxQuote')`; test that the quote is removed on a shared device after using it.

### Measurement plan — plan only

Measure the **time in seconds to build and save a five-meal quote**. Plan a five-person moderated check using a stopwatch and a blank tally sheet; report median completion time and whether each task completed. Do not record participant names, dietary answers, or other personal data. This measures prototype usability, not demand.

## Before implementation

1. Use the user-approved sample price, sample discount, and sample day/time labels as demo fixtures; do not represent them as real business values.
2. The two implementers are confirmed: Sebastian owns design/research/testing; Thomas owns coding and website implementation.
3. Team reads and confirms the two AI decision revisions above before requesting further code.
4. Update contribution records with actual work and review evidence.

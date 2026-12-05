# Plan — Five-Meal Weekly Prep Box

**Status:** Scope draft for team review; no site implementation has started.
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
- A generated `DEMO-...` confirmation reference ID.
- A clear notice that this is a browser-only prototype: no payment was taken and no real order, pickup, or delivery was created.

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
- `localStorage` key: `mealPrepBox.v1`. JavaScript stores only selected meal IDs, fulfillment mode, demo reference ID, and the saved timestamp. On reload, read `localStorage.getItem("mealPrepBox.v1")`, validate the IDs against the menu, and rebuild the confirmation. Provide a **Clear saved box** control.
- Do not store names, addresses, contact details, account data, payment data, or health answers. Dietary filters remain in memory and are not persisted. Browser storage is local to this browser and is not secure or shared across devices.
- Explicitly exclude real payment processing, a backend/database, user accounts/passwords, actual order submission, fulfillment logistics, and analytics. No real-world order or quote is created.

## User stories and acceptance results

1. **Use the curated path**
   - Steps: Choose a five-meal box, select the High-Protein lane, choose five sample meals, and choose pickup or delivery.
   - Expected: Only qualifying sample meals are shown; the five-item count and totals update; saving before the demo cutoff shows the shared confirmation.
2. **Use the filter-first path**
   - Steps: Open the menu, apply dietary/macro filters, inspect ingredients, select five meals, and choose pickup or delivery.
   - Expected: Filters affect the visible sample menu; the live box counter and combined macros update; saving before the demo cutoff shows the same confirmation format.
3. **Review the saved confirmation**
   - Steps: Save five meals and inspect the confirmation screen.
   - Expected: It lists five meals, combined macros, demo subtotal/discount/total, fulfillment mode, and a `DEMO-...` reference ID; it clearly says no payment or real order occurred.
4. **Reload and clear**
   - Steps: Reload the same browser, revisit the saved box, then use Clear saved box.
   - Expected: The confirmation restores from `localStorage`; clearing removes the stored demo box and returns to the menu.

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

## Planned checks and one measurement

- **Keyboard:** complete both flows with Tab, Shift+Tab, Enter, and Space; verify visible focus, named controls, usable disclosures, and no keyboard trap.
- **Phone:** inspect at 375–390 CSS px; verify filters, five-meal counter, fulfillment controls, and confirmation work without horizontal scrolling.
- **Privacy/correctness:** inspect `localStorage` after saving and clearing; verify only the specified demo fields are stored, totals/discount match the JSON data, no personal data is requested, and no network request submits an order.
- **Measure:** task completion time in seconds for building and saving the five-meal box. Plan to observe five classmates with a stopwatch and blank tally sheet; report median time and completion failures without recording names or dietary information. This measures prototype usability, not demand.

## Before implementation

1. Use the user-approved sample price, sample discount, and sample day/time labels as demo fixtures; do not represent them as real business values.
2. The two implementers are confirmed: Sebastian owns design/research/testing; Thomas owns coding and website implementation.
3. Begin coding only after the plan and sample-data assumptions are reviewed; update contribution records with actual work and review evidence.

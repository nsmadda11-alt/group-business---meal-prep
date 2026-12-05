# Plan — Five-Meal Weekly Prep Box

**Status:** Step 2 is in progress with a partner. Step 3 decisions are approved; features still need to be coded and tested. This update does not edit implementation files.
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

## Step 4 — Divide work and review 50/50

The two active members confirmed are **Noah Madda (Member A)** and **Sebastian Hernandez (Member B)**. Each reviews the other person's work.

| Area | Task scope | Owner | Reviewer |
|---|---|---|---|
| Design | Wireframes/layout for Path A (Plan-First), Path B (Filter-First menu, sticky bar, and ingredient drawer), and mobile layout. | Noah Madda — [@nsmadda11-alt](https://github.com/nsmadda11-alt) | Sebastian Hernandez — [@DecearingApple](https://github.com/DecearingApple) |
| Coding — Path A & Data | Meal JSON dataset, Path A curated selector, and localStorage save/reload quote logic. | Noah Madda — [@nsmadda11-alt](https://github.com/nsmadda11-alt) | Sebastian Hernandez — [@DecearingApple](https://github.com/DecearingApple) |
| Coding — Path B & UI | Multi-select allergen/macro filter bar, one-click ingredient drawer, and sticky five-meal counter. | Sebastian Hernandez — [@DecearingApple](https://github.com/DecearingApple) | Noah Madda — [@nsmadda11-alt](https://github.com/nsmadda11-alt) |
| Testing | Keyboard navigation, 375px phone viewport, reload persistence, and user-story verification. | Sebastian Hernandez — [@DecearingApple](https://github.com/DecearingApple) | Noah Madda — [@nsmadda11-alt](https://github.com/nsmadda11-alt) |

These are assigned tasks, not claims that implementation or testing is complete.

### Partner task echo

Noah Madda explained the task on 2026-12-05. This is a real teammate response reported by Sebastian Hernandez.

- Partner’s explanation: **“The task is to deliver weekly meals to customers for either pickup or delivery.”**
- How it shaped the plan: The research describes both pickup and local delivery, so the exact task now explicitly includes choosing pickup or delivery before saving. The confirmation remains a demo-only saved box, not a promise that fulfillment occurs.

### Outside-peer walkthrough — pending

The partner task echo above does not replace this separate walkthrough. Show both paths or their wireframe/description to a classmate or friend outside the pair, then ask: **“How would you find dairy-free, high-protein meals and lock in a five-meal box?”**

- Outside peer and date: **Pending**
- Peer’s actual 2–3 sentence explanation: **Pending**
- What confused them or what they confirmed made sense: **Pending**

## Existing GitHub feedback reviewed with AI

- [Issue #1 — “Adjacents”](https://github.com/nsmadda11-alt/group-business---meal-prep/issues/1) asks whether the adjacent references are suitable. It is open and has no comments. Keep Factor, Trifecta, and Chipotle labeled as adjacent interaction references, explain how each differs from the local service, and investigate a closer local comparator later. Before closing it, ask the reviewer to retry; if waiting, record the request and contact Professor Williams.
- [Issue #2 — “Is it worth it?”](https://github.com/nsmadda11-alt/group-business---meal-prep/issues/2) asks about profitability. Its existing comment proposes estimating meal costs and willingness to pay; it is by @DecearingApple, so it is a team research prompt, not independent peer feedback. Investigate costs separately; treat all menu prices and the unlocked discount here as demo data until verified. Before closing it, ask the reviewer to retry; if waiting, record the request and contact Professor Williams.
- In the future code PR, link relevant issue numbers, summarize the investigation/fix, and ask the reviewer to retry before closing the issue. No code PR or reviewer retry has happened yet.

## Team Review Decisions – Step 3

Sebastian and his teammate reviewed the two proposed AI-assisted decisions and agreed to approve both.

1. **Quote storage:** Approved. The website will use `weeklyMealBoxQuote` in localStorage to save the demo quote. Customers will be able to retrieve it after refreshing the page and clear it using the Clear Saved Quote feature.
2. **Modal focus behavior:** Approved. Keyboard focus will move into the modal when it opens, remain inside while it is open, and return to the original button when it closes.

Both decisions were reviewed and accepted by the team before implementation.

**Pricing:** Demo placeholders will remain clearly labeled as sample values until actual business pricing is verified.

The full AI decision revisions and planned checks are in [Plan Checks, Privacy, and Measurement requirement 3](Plan%20Checks%2C%20Privacy%2C%20and%20Measurement%20requirement%203). The plan approval is complete; the features still need to be coded and tested.

## Before implementation

1. Use the user-approved sample price, sample discount, and sample day/time labels as demo fixtures; do not represent them as real business values.
2. The two active members and reciprocal reviewers are confirmed in the Step 4 table.
3. Step 3 plan approval is complete; the quote storage and modal focus features still need implementation and testing.
4. Conduct and record the outside-peer walkthrough; do not treat Noah's partner task echo as that external feedback.
5. Update contribution records with actual work and review evidence.

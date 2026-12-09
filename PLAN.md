# Review 2 — Plan: Local Weekly Meal-Prep Service

## Team Members & Contributions
- **Noah Madda (`@nsmadda11-alt`):** Designed Path A/B customer flows and wireframes, authored user stories and `localStorage` save/reload architecture, and configured GitHub Pages deployment.
- **Sebastian (`@DcearingApple`):** Co-planned Path B allergen/macro filtering and sticky 5-meal bundle counter, defined testing/accessibility checks (keyboard & `375px` mobile), and co-reviewed repository files.

**Repository & Live GitHub Pages Link:** See [Live Link](./Live%20Link) (`https://nsmadda11-alt.github.io/group-business---meal-prep/`)

---

## Plan Sections (Direct Links)
1. **Customer, Task, End State & Two Paths (Requirement 1):**  
   [align on the customer requirement 1](./align%20on%20the%20customer%20requirement%201)
2. **User Stories & Clickable GitHub Pages Plan (Requirement 2):**  
   [User Stories & Technical Plan (Requirement 2)](./User%20Stories%20%26%20Technical%20Plan%20(Requirement%202))
3. **Team Split, Reviewers & Peer Walkthrough (Requirement 3):**  
   [Divide Design, Coding, and Testing Between You and Your Partner + Do the Peer Walkthrough (Requirement 3)](./Divide%20Design%2C%20Coding%2C%20and%20Testing%20Between%20You%20and%20Your%20Partner%20%2B%20Do%20the%20Peer%20Walkthrough%20(Requirement%203))
4. **AI Decision Review, Accessibility Checks, Privacy & Measurement Plan (Requirement 4):**  
   [Plan Checks, Privacy, and Measurement requirement 3](./Plan%20Checks%2C%20Privacy%2C%20and%20Measurement%20requirement%203)
5. **Research Reference:**  
   [Research](./Research)

---

## Feedback, decisions, and validation status

### Partner task clarification

On December 5, 2026, Noah Madda explained: “The task is to deliver weekly
meals to customers for either pickup or delivery.” This partner task echo
clarified that the task must include a fulfillment choice. It is not the
separate outside-peer walkthrough.

Both paths therefore include pickup or delivery before saving. The saved
confirmation remains a browser-only demo, not a real order or fulfillment
promise.

### Outside-peer walkthrough — pending

No outside-peer explanation or test result is recorded yet. Show both paths to
a classmate or friend outside the pair and ask: “How would you find dairy-free,
high-protein meals and lock in a five-meal box?” Record their actual response,
what confused them or made sense, and any change made. Do not substitute the
partner task echo for this walkthrough.

### GitHub issues — not independent peer review

- [Issue #1 — Adjacents](https://github.com/nsmadda11-alt/group-business---meal-prep/issues/1)
  asks whether the adjacent references are suitable. It has no comments and
  remains open.
- [Issue #2 — Is it worth it?](https://github.com/nsmadda11-alt/group-business---meal-prep/issues/2)
  asks about profitability. Its only comment is from `@DecearingApple`, a team
  member, not an independent reviewer. It remains open.
- No reviewer retry or close-out is documented for either issue.

### Team prototype checks — not a participant study

Local Version B checks at a 375px viewport recorded that dairy-free filtering
reduced six meals to five, dairy-free plus nut-free reduced the menu to four,
and five distinct selections enabled review and the sample discount. Ingredient
and review dialogs handled Escape and returned focus; a saved quote restored
after reload and cleared on request; and a nickname containing markup rendered
as text. These checks do not replace the outside-peer walkthrough or a
same-task A/B comparison.

### Decision and evidence boundary

The current team preference recorded in [Group Improve](IMPROVE.md) is Version
A for clarity and concision. This is a team judgment, not a measured result.
Menu nutrition, prices, discounts, and cutoff values remain sample data.

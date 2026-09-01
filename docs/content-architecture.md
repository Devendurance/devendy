# Content Architecture

## Principle

The site is organized around **evidence**, not titles.

A visitor should understand the hierarchy like this:

1. What Endy is interested in and building toward.
2. What he has actually built.
3. What he has contributed to other ecosystems.
4. What prior experience supports that trajectory.
5. How he thinks.
6. How to reach him.

Projects, Contributions, and Experience are separate content types because they answer different questions.

---

# 1. Global navigation

Recommended primary nav:

- Home
- Work
- Contributions
- About
- Contact

Optional:

- Notes / Writing

Do not include a "Services" nav item unless Endy later deliberately reintroduces a specific service offer.

Social icons can live in the utility area/footer.

---

# 2. Homepage `/`

## Goal

Fast comprehension + strongest evidence.

This is curated, not exhaustive.

## Recommended sequence

### A. Hero

Communicate:

- emerging AI/agentic infrastructure
- builder orientation
- developer adoption
- evidence-first way of working

No résumé dump.

### B. Selected Work

Render a curated subset from project data.

Selection rule:

```ts
projects
  .filter((project) => project.featured)
  .sort((a, b) => a.featuredOrder - b.featuredOrder)
```

Recommended initial featured count: 3–4.

The exact count should follow the existing `design.md` composition.

Immediately below:

**View all work** → `/work`

### C. Contributions preview

Show up to 3 verified recent/high-signal contributions.

If none are verified yet, show a truthful empty state or omit the cards while retaining a lightweight explanation.

### D. How I Work

Compact operating philosophy.

This replaces marketing philosophy/service sections.

### E. Supporting Experience

Small, curated, verified.

Do not reproduce a huge logo wall simply because the old site had one.

### F. Writing / Notes

Optional preview only if real content exists.

### G. Contact

Direct invitation for relevant technical/ecosystem conversations.

---

# 3. Work archive `/work`

## Goal

Be the canonical project index.

## Required behavior

- includes all projects, featured and non-featured
- projects can be added without editing page markup
- archive should scale beyond the initial five
- optional tag/filter system can be introduced when useful
- every card should use factual content only
- incomplete projects can exist without fake case-study copy

## Project card hierarchy

Recommended:

1. title
2. verified one-liner
3. year/status
4. tags/domains
5. one evidence indicator if available
6. CTA

Possible CTA states:

- `Read case study`
- `View project`
- `Case study coming together` — only if the project is intentionally listed before its write-up is complete

Avoid disabled buttons with no explanation.

---

# 4. Project detail `/work/[slug]`

## Goal

Show engineering/product substance.

A case study is not a marketing success story. It is a record of:

- context
- problem
- what was built
- architecture
- decisions
- failure/friction
- verification
- outcome
- learning

## Recommended layout

### Hero
- project name
- one-liner
- year
- project status
- role
- verified links
- strong project visual

### Context
Why the project existed.

### What I built
Concrete product/system description.

### Under the hood
Architecture, stack, integrations, flow.

### What had to work
The non-obvious technical conditions that made the demo/product real.

### What broke
Friction, bugs, constraints, wrong assumptions.

### Decisions
Important tradeoffs.

### Evidence
Receipts, deployments, repository, live demo, metrics, screenshots, awards, external references.

### Outcome
Only verified outcomes.

### What I learned
Technical/product/ecosystem insight.

### Related
Related contributions, writing, or projects if those relationships are real.

---

# 5. Contributions `/contributions`

## Goal

Capture useful ecosystem work that is not a standalone project.

This route must become more valuable over time.

## Contribution types

- Code / PR
- SDK / integration
- Developer tool
- Example / starter
- Documentation
- Tutorial / guide
- Technical research
- Workshop / talk
- DX fix
- Ecosystem support

## Archive behavior

Initial version:

- chronological or impact-oriented list
- filters only if enough entries exist
- each contribution can link to external evidence
- status is explicit

Future version may support:

- `/contributions/[slug]` for larger contribution write-ups
- ecosystem filters
- type filters
- year grouping

Do not build detail routes prematurely unless content warrants them.

---

# 6. Experience

Preferred treatment:

- concise section on `/about`
- optional dedicated `/experience` route only if the verified history becomes rich enough

## Purpose

Explain the experience that shaped Endy's product/distribution/developer-ecosystem thinking.

This is not a traditional CV wall.

Each item should make the nature of the relationship precise:

- Ambassador
- Community contributor
- Developer advocate
- Contractor
- Employee
- Hackathon participant
- Partner contributor
- Other verified relationship

Never collapse these into "worked with."

---

# 7. About `/about`

## Goal

Connect the dots.

Recommended sections:

### Intro
Current direction and working identity.

### How I work
Learning by building, AI as assistant/reviewer/auditor, evidence-first philosophy.

### Why developer adoption
Explain the connection between technical depth and communication.

### Experience
Verified ecosystem/ambassador/growth background.

### Current interests
Keep this broad enough to remain useful but specific enough to be legible:

- AI infrastructure
- agentic systems
- developer tooling
- agent payments / identity / trust / observability
- AI × finance/onchain systems
- developer ecosystems

### Contact
Direct invitation.

---

# 8. Writing / Notes

Route recommendation:

`/notes` or `/writing`

Do not create both.

Choose based on Endy's desired tone:

- `/notes` feels more builder/research oriented.
- `/writing` feels more formal/editorial.

Content types may include:

- build notes
- technical explainers
- postmortems
- ecosystem research
- developer friction reports
- architecture notes
- product essays

If the old site contains growth essays that still represent Endy's thinking, they can remain available but should not dominate the new homepage.

---

# 9. Contact

Preferred route or section:

`/contact`

or a strong homepage/footer contact section.

The contact surface should support:

- relevant roles
- technical collaborations
- developer ecosystem work
- product/infrastructure conversations
- speaking/workshops if desired
- founder conversations

It should not feel like a marketing agency lead form.

Fields, if a form exists:

- Name
- Email
- What are you building?
- What would you like to talk about?

Avoid qualification questions about marketing budgets, growth spend, or funnel problems unless Endy deliberately restores a consulting offer.

---

# 10. Footer

Recommended:

- Endy / Endurance
- short current positioning
- X
- GitHub once verified
- email once verified
- optional Telegram
- optional Calendly
- copyright/year
- "Built by Endy" if desired

Do not overload the footer with every ecosystem logo.

---

# 11. Information density rhythm

Translate the reference layout principle rather than copying it.

Recommended rhythm:

- Hero: sparse
- Featured Work: dense/visual
- Contributions: medium
- Working philosophy: sparse
- Experience: structured but light
- Notes: medium
- Contact: sparse

This gives the scrapbook/editorial system room to breathe without sacrificing readability.

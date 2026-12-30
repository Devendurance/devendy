# Contributions System

## Purpose

The Contributions system captures useful work that does not need to become a standalone project.

Examples include:

- an upstream PR
- SDK helper
- integration example
- starter template
- tutorial
- documentation improvement
- developer tool
- technical research
- workshop
- DX fix
- ecosystem support

The underlying question is:

> **Did this make a developer system easier to understand, use, extend, or trust?**

---

# 1. Contribution taxonomy

Use a controlled taxonomy so the archive remains coherent.

Recommended `type` values:

- `code-pr`
- `sdk-integration`
- `developer-tool`
- `example-starter`
- `documentation`
- `tutorial-guide`
- `technical-research`
- `workshop-talk`
- `dx-fix`
- `ecosystem-support`

Do not use "other" until a real contribution fails to fit.

---

# 2. Status taxonomy

Recommended:

- `open`
- `in-review`
- `merged`
- `published`
- `shipped`
- `archived`

Use exact state.

Do not describe an open PR as a contribution "to the official product" if it has not been accepted.

---

# 3. Schema

```ts
export interface Contribution {
  id: string;
  slug?: string;

  title: string;
  type:
    | "code-pr"
    | "sdk-integration"
    | "developer-tool"
    | "example-starter"
    | "documentation"
    | "tutorial-guide"
    | "technical-research"
    | "workshop-talk"
    | "dx-fix"
    | "ecosystem-support";

  ecosystem: string;
  organization?: string;

  date?: string;
  year?: number;

  status:
    | "open"
    | "in-review"
    | "merged"
    | "published"
    | "shipped"
    | "archived";

  summary: string;
  whyItMattered?: string;

  links: {
    primary?: string;
    repo?: string;
    pr?: string;
    docs?: string;
    article?: string;
    video?: string;
  };

  technologies: string[];

  evidence: Array<{
    label: string;
    url?: string;
    verified: boolean;
  }>;

  verification: {
    state: "verified" | "partially-verified" | "needs-verification";
    notes: string[];
  };
}
```

---

# 4. Archive behavior

Route:

`/contributions`

Initial layout:

- editorial list or compact cards
- newest or highest-signal first
- each entry shows type, ecosystem, status, date, summary, and evidence link

Future filters:

- ecosystem
- type
- year
- status

Do not build complex filter UI until the number of entries justifies it.

---

# 5. Homepage contribution preview

Homepage may show up to three verified entries.

Selection can use:

```ts
featured: boolean
featuredOrder?: number
```

if desired.

Do not treat "recent" as automatically "important."

A merged SDK contribution from six months ago may be more useful than a minor post from yesterday.

---

# 6. Detail pages

Most contributions do not need their own route.

Link directly to the primary external evidence when that tells the story.

Create `/contributions/[slug]` only when a contribution has enough context to warrant a proper write-up.

Examples:

- a major multi-PR integration
- a developer toolkit
- a substantial research report
- a workshop with reusable materials
- a DX investigation with multiple fixes

---

# 7. Illustrative examples — NOT REAL ENDY CLAIMS

The following examples show formatting only.

**Do not render them as portfolio content.**

## Example A — open-source PR

```yaml
title: "Add deterministic spend-limit enforcement"
type: code-pr
ecosystem: "{{example_ecosystem}}"
organization: "{{example_org}}"
status: in-review
summary: "Moved a safety constraint from agent instructions into deterministic tool-level enforcement."
links:
  pr: "{{example_pr_url}}"
verification:
  state: verified
```

## Example B — starter kit

```yaml
title: "Agent payments starter"
type: example-starter
ecosystem: "{{example_ecosystem}}"
status: published
summary: "A minimal reference implementation showing how to connect an agent to a payment-enabled API."
links:
  repo: "{{example_repo}}"
verification:
  state: verified
```

## Example C — technical research

```yaml
title: "Where developers get stuck onboarding"
type: technical-research
ecosystem: "{{example_ecosystem}}"
status: published
summary: "A source-backed review of onboarding friction, missing examples, and documentation gaps."
links:
  article: "{{example_article}}"
verification:
  state: verified
```

Again: illustrative only.

---

# 8. Contribution evidence vocabulary

Useful annotations:

- `MERGED`
- `IN REVIEW`
- `PUBLISHED`
- `SHIPPED`
- `DOCS`
- `SDK`
- `DX FIX`
- `WORKSHOP`
- `RESEARCH`

Keep status visually distinct from impact.

"MERGED" proves acceptance.

It does **not** automatically prove major impact.

---

# 9. Contribution collection checklist

For every real entry, collect:

- Exact title
- Exact ecosystem/org
- Nature of contribution
- Exact status
- Date
- Primary link
- What Endy actually did
- Why it mattered
- Whether it was accepted/merged/published
- Any maintainer review
- Any measurable usage or downstream adoption
- Whether Endy can publicly claim the relationship

This is especially important when work touches official repositories or well-known ecosystem teams.

---

# 10. Implemented archive (current state)

The archive is live at `/contributions` and backed by `src/content/contributions.ts`. The implemented schema is narrower than the sketch above because every entry links to a public post, a playable build, or both:

```ts
type Contribution = {
  slug: string;
  title: string;
  type: "tutorial" | "review" | "build-log" | "game" | "ai-generation" | "oss";
  year: string;
  status: "draft" | "published";
  summary: string;
  stack: string[];
  links: { label: string; href: string; kind: "article" | "game" | "reference"; verification: VerificationStatus }[];
  visual?: ProjectVisual;
  previewKind?: "embed" | "post-media" | "page-capture";
  embed?: { provider: "itch"; src: string; title: string; width: number; height: number; href: string; verification: VerificationStatus };
  verification: VerificationStatus;
};
```

The archive filters by category on the page: tutorials, reviews, build logs, games, AI generations (generated video, character and spec work), and open source.

## Preview rules

- `embed`: a live third-party widget is inside the preview dialog. Only itch.io supports this today (`https://itch.io/embed/<game-id>`).
- `post-media`: the card shows media attached to the public post. It is labeled "source media" and never described as a capture.
- `page-capture`: the card shows a Playwright capture of the linked page, with a full-page capture in the dialog.

X, itch.io and opengame.io all refuse to render inside an iframe from another origin, so embedded previews are screenshots plus, where available, an official widget.

## Capture pipeline

```bash
npm run capture:contribution-previews
```

The script downloads post media, captures the itch.io and OpenGame pages, and writes:

- `src/assets/contributions/<slug>-card.webp`
- `src/assets/contributions/previews/<slug>-full-page.webp`

Re-run it when a post's cover media or a store page changes, then update the recorded dimensions and alt text.

# Experience System

## Purpose

Experience supports Endy's current identity. It should not pull the portfolio back into being a marketing résumé.

The useful story is:

> Endy's earlier ecosystem, ambassador, growth, and community-facing experience taught him how products are explained, distributed, and adopted. That experience now compounds with deeper technical building.

Do not imply that ambassador work was employment or contracting unless verified.

---

# 1. Known inventory requiring verification

Research supplied for the current live site identified these names:

- Merlin Market
- Injective
- XION
- Aptos
- Arbitrum
- Zentry
- Tanssi
- Impossible Cloud Network
- Naoris Protocol
- Orbitt AI

This is an **inventory**, not a verified résumé.

Do not automatically render every item.

For each organization, verify:

- exact organization/project spelling
- exact relationship
- title
- dates
- what Endy actually did
- whether the relationship was official
- whether the relationship is current or historical
- public evidence
- whether logos/brand assets may be used

---

# 2. Relationship vocabulary

Use precise labels.

Recommended values:

- `employee`
- `contractor`
- `developer-advocate`
- `ambassador`
- `community-contributor`
- `ecosystem-contributor`
- `hackathon-participant`
- `partner`
- `other`

Avoid:

> Worked with Injective

when the verified relationship is:

> Injective Ambassador

or:

> Hackathon participant in an Injective program.

Precision builds trust.

---

# 3. Schema

```ts
export interface ExperienceItem {
  id: string;
  organization: string;

  relationship:
    | "employee"
    | "contractor"
    | "developer-advocate"
    | "ambassador"
    | "community-contributor"
    | "ecosystem-contributor"
    | "hackathon-participant"
    | "partner"
    | "other";

  title: string;

  startDate?: string;
  endDate?: string;
  current: boolean;

  summary: string;

  responsibilities: string[];
  evidence: Array<{
    label: string;
    url?: string;
    verified: boolean;
  }>;

  logo?: string;
  website?: string;

  verification: {
    state: "verified" | "partially-verified" | "needs-verification";
    notes: string[];
  };
}
```

---

# 4. Homepage treatment

Experience should be compact.

Preferred pattern:

- 3–5 verified entries maximum
- exact relationship label
- org
- time period
- one sentence

Do not place ten logos above the projects.

The homepage priority remains:

**builds → contributions → working philosophy → experience**

not:

**brands → claims → services → projects**

---

# 5. About-page treatment

The `/about` page can hold the fuller verified history.

Suggested framing:

## Ecosystem experience

> Before my portfolio became more engineering-heavy, I spent a lot of time close to ecosystem growth, communities, and distribution. That experience made me care about what happens after a product ships: whether developers understand it, whether the story travels, and where adoption breaks.

Then show precise experience items.

---

# 6. What to preserve from the old site

Potentially preserve, once verified:

- official ambassador roles
- meaningful community/ecosystem programs
- technical content produced for ecosystems
- workshops
- developer education
- concrete results that have evidence
- public contributions
- selected writing that still represents Endy's thinking

Do not preserve simply because it fills space:

- screenshot testimonial walls without context
- vague "high-performing content" claims
- vanity numbers with no source
- service packages
- founder qualification funnels
- generic logo walls

---

# 7. Verification prompt per organization

Before publication, answer:

1. What was the exact program/relationship?
2. What exact title did Endy use?
3. Was the relationship official?
4. When did it begin/end?
5. What did Endy actually do?
6. Which work is publicly visible?
7. Is there a program page, announcement, badge, repository, article, event, or public account confirming it?
8. Are any metrics claimed? If yes, what is the source?
9. Is the organization name/logo safe and appropriate to display?
10. Does this experience still strengthen Endy's current developer-infrastructure narrative?

If #10 is weak, it may belong only in a downloadable CV or LinkedIn rather than the portfolio homepage.

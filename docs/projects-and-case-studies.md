# Projects and Case Studies

## Accuracy rule

These project names are confirmed in this package:

### Initial Selected / Featured Work pool

1. Nostos
2. OmnisRouter
3. SignalCity
4. Providus
5. Metron

### Additional confirmed Work archive projects

6. FullRoar
7. Vindex
8. Arete
9. Sigillum

Everything else about the projects must be verified before publication.

`featured: false` is an editorial state, not a quality judgment. FullRoar, Vindex, Arete, and Sigillum belong in `/work` from the beginning but should initially stay off the landing-page Featured Work section unless Endy later changes their `featured` values.

Do not infer a project's function from its name.

---

# 1. Recommended project schema

Example TypeScript shape:

```ts
export type VerificationState =
  | "verified"
  | "partially-verified"
  | "needs-verification";

export interface ProjectEvidence {
  id: string;
  type:
    | "live-demo"
    | "repository"
    | "deployment"
    | "transaction"
    | "receipt"
    | "metric"
    | "award"
    | "screenshot"
    | "external-reference"
    | "other";
  label: string;
  value?: string;
  url?: string;
  verified: boolean;
  sourceNote?: string;
}

export interface Project {
  slug: string;
  title: string;
  featured: boolean;
  featuredOrder?: number;
  publication: "draft" | "listed" | "published";
  status?: "active" | "shipped" | "prototype" | "archived";
  year?: number;

  oneLiner?: string;
  summary?: string;

  role?: string;
  domains: string[];
  ecosystems: string[];
  stack: string[];

  heroImage?: string;
  gallery?: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;

  links: {
    live?: string;
    repo?: string;
    demo?: string;
    docs?: string;
    post?: string;
  };

  metrics: Array<{
    label: string;
    value: string;
    source?: string;
    verified: boolean;
  }>;

  awards: Array<{
    title: string;
    event?: string;
    year?: number;
    source?: string;
    verified: boolean;
  }>;

  evidence: ProjectEvidence[];

  caseStudy: {
    context?: string;
    problem?: string;
    whatIBuilt?: string;
    architecture?: string;
    whatHadToWork?: string[];
    whatBroke?: string[];
    decisions?: Array<{
      decision: string;
      reason: string;
      tradeoff?: string;
    }>;
    outcome?: string;
    lessons?: string[];
  };

  verification: {
    state: VerificationState;
    lastReviewed?: string;
    notes: string[];
  };
}
```

If the existing repo is not TypeScript, model the same concepts in its native data format.

---

# 2. Featured-work behavior

Homepage Featured Work must be data-driven.

```ts
const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.featuredOrder - b.featuredOrder);
```

Do not manually wire specific project components into the homepage.

This lets Endy change what is featured by editing content only.

Initial `featured` values should be treated as an editorial choice, not a factual claim. Codex may set a temporary ordering for layout purposes, but Endy should be able to change it easily.

Recommended initial behavior:

- feature 3–4 projects from the initial Selected Work pool on `/`
- show all nine confirmed projects on `/work`
- seed FullRoar, Vindex, Arete, and Sigillum with `featured: false`
- immediately below Featured Work render `View all work` → `/work`

The archive can continue growing beyond these nine without changing page components.

---

# 3. Seed data

Use explicit placeholders.

## Nostos

```yaml
slug: nostos
title: Nostos
featured: true
featuredOrder: 1
status: unknown
year: null

oneLiner: "{{nostos_verified_one_liner}}"
summary: "{{nostos_verified_summary}}"
role: "{{nostos_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{nostos_verified_live_url_or_remove}}"
  repo: "{{nostos_verified_repo_url_or_remove}}"
  demo: "{{nostos_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed."
    - "Verify function, stack, integrations, deployment state, links, metrics, awards, and evidence before publication."
```

## OmnisRouter

```yaml
slug: omnisrouter
title: OmnisRouter
featured: true
featuredOrder: 2
status: unknown
year: null

oneLiner: "{{omnisrouter_verified_one_liner}}"
summary: "{{omnisrouter_verified_summary}}"
role: "{{omnisrouter_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{omnisrouter_verified_live_url_or_remove}}"
  repo: "{{omnisrouter_verified_repo_url_or_remove}}"
  demo: "{{omnisrouter_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed."
    - "Verify function, stack, integrations, deployment state, links, metrics, awards, and evidence before publication."
```

## SignalCity

```yaml
slug: signalcity
title: SignalCity
featured: true
featuredOrder: 3
status: unknown
year: null

oneLiner: "{{signalcity_verified_one_liner}}"
summary: "{{signalcity_verified_summary}}"
role: "{{signalcity_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{signalcity_verified_live_url_or_remove}}"
  repo: "{{signalcity_verified_repo_url_or_remove}}"
  demo: "{{signalcity_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed."
    - "Do not infer what SignalCity does from its name."
```

## Providus

```yaml
slug: providus
title: Providus
 featured: true
 featuredOrder: 4
status: unknown
year: null

oneLiner: "{{providus_verified_one_liner}}"
summary: "{{providus_verified_summary}}"
role: "{{providus_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{providus_verified_live_url_or_remove}}"
  repo: "{{providus_verified_repo_url_or_remove}}"
  demo: "{{providus_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed."
    - "Do not infer what Providus does from its name."
```

## Metron

```yaml
slug: metron
title: Metron
featured: true
featuredOrder: 4
status: unknown
year: null

oneLiner: "{{metron_verified_one_liner}}"
summary: "{{metron_verified_summary}}"
role: "{{metron_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{metron_verified_live_url_or_remove}}"
  repo: "{{metron_verified_repo_url_or_remove}}"
  demo: "{{metron_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed for Endy's portfolio."
    - "Previous account context contained ambiguity around Metron ownership/history."
    - "Endy's current inclusion resolves the portfolio decision, but technical claims and ownership wording still require evidence."
```

Endy may change which projects are featured.

---


## FullRoar

```yaml
slug: fullroar
title: FullRoar
featured: false
featuredOrder: 6
status: unknown
year: null

oneLiner: "{{fullroar_verified_one_liner}}"
summary: "{{fullroar_verified_summary}}"
role: "{{fullroar_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{fullroar_verified_live_url_or_remove}}"
  repo: "{{fullroar_verified_repo_url_or_remove}}"
  demo: "{{fullroar_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed."
    - "Seed in the complete /work archive with featured: false initially."
    - "Verify function, stack, integrations, deployment state, links, metrics, awards, and evidence before publication."
```

## Vindex

```yaml
slug: vindex
title: Vindex
featured: false
featuredOrder: 7
status: unknown
year: null

oneLiner: "{{vindex_verified_one_liner}}"
summary: "{{vindex_verified_summary}}"
role: "{{vindex_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{vindex_verified_live_url_or_remove}}"
  repo: "{{vindex_verified_repo_url_or_remove}}"
  demo: "{{vindex_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed."
    - "Seed in the complete /work archive with featured: false initially."
    - "Do not infer what Vindex does from its name."
```

## Arete

```yaml
slug: arete
title: Arete
featured: false
featuredOrder: 8
status: unknown
year: null

oneLiner: "{{arete_verified_one_liner}}"
summary: "{{arete_verified_summary}}"
role: "{{arete_verified_role}}"

domains: []
ecosystems: []
stack: []

links:
  live: "{{arete_verified_live_url_or_remove}}"
  repo: "{{arete_verified_repo_url_or_remove}}"
  demo: "{{arete_verified_demo_url_or_remove}}"

metrics: []
awards: []
evidence: []

verification:
  state: needs-verification
  notes:
    - "Project name is user-confirmed."
    - "Seed in the complete /work archive with featured: false initially."
    - "Do not infer what Arete does from its name."
```

## Sigillum

Sigillum is a confirmed project name and is currently listed in the archive with `featured: false`. Its function, role, timeline, stack, links, and evidence remain unverified and must be collected before publication.

# 4. Project content collection prompt

For each project, collect answers to these questions before replacing placeholders.

## Identity

- What is the project in one plain sentence?
- What problem or opportunity made you build it?
- Was this a solo build, team build, contribution, or client/company project?
- What was your exact role?
- When was it built?
- Is it active, shipped, prototype, or archived?

## Technical

- What technologies were actually used?
- Which integrations were real?
- Which network/environment was used?
- What did the system do end-to-end?
- What was mocked, if anything?
- What was the hardest technical part?
- Which assumptions failed?
- What did you debug that wasn't obvious from the docs?

## Evidence

- Repository URL?
- Live URL?
- Demo/video?
- Deployment address?
- Transaction hash?
- Receipt/attestation?
- Screenshot?
- Package/download metric?
- User metric?
- Award?
- External mention?
- Maintainer review?
- Any public source that independently supports the claim?

## Outcome

- What objectively happened after shipping?
- Did anyone use it?
- Did it win anything?
- Did it lead to a relationship, contribution, or opportunity?
- What did you learn that changed how you now build?

---

# 5. Case-study template

Use only the sections that have substance.

## Header

`{{project_name}}`

`{{verified_one_liner}}`

Metadata:

- `{{year}}`
- `{{status}}`
- `{{role}}`
- `{{verified_domains}}`

Links:

- `Live`
- `Code`
- `Demo`
- `Evidence`

Only show links that exist.

---

## WHY THIS EXISTED

`{{2_to_4_paragraph_context}}`

Keep it concrete.

---

## WHAT I BUILT

`{{plain_description_of_actual_system}}`

Avoid:

> "A revolutionary AI-powered platform..."

Prefer:

> "A tool that {{specific_job}}."

---

## HOW IT WORKED

Explain the system in a developer-readable flow.

Example structure:

```text
{{input}}
    ↓
{{component_or_service}}
    ↓
{{verification_or_processing_step}}
    ↓
{{output}}
```

Add architecture visuals only when they improve comprehension.

---

## WHAT HAD TO BE TRUE

This section captures the technical conditions beneath the demo.

Examples of the *kind* of question to answer:

- Did a real wallet sign something?
- Did a real API return the result?
- Was state persisted?
- Was a transaction actually executed?
- Did an external service verify the request?
- Was the result reproducible?

Only include factual answers.

---

## WHAT BROKE

This is an Endy-owned differentiator.

Document 1–4 meaningful issues.

Format:

### `{{issue}}`

What happened:

`{{fact}}`

Why:

`{{root_cause}}`

What changed:

`{{fix_or_decision}}`

What Endy learned:

`{{lesson}}`

Do not invent a dramatic failure for storytelling.

---

## THE DECISIONS

Highlight choices that reveal judgment.

```text
Decision: {{decision}}
Why: {{reason}}
Tradeoff: {{tradeoff}}
```

---

## EVIDENCE

Render verified artifacts as evidence cards/callouts.

Possible categories:

- `LIVE`
- `REPOSITORY`
- `DEPLOYMENT`
- `REAL TRANSACTION`
- `RECEIPT`
- `USAGE`
- `AWARD`
- `EXTERNAL REFERENCE`

Each needs an actual source.

---

## OUTCOME

`{{verified_outcome_only}}`

If no external outcome exists, a technically honest outcome is acceptable:

> The prototype proved `{{specific_thing}}` end-to-end.

Only say this if Endy can verify the end-to-end claim.

---

## WHAT I LEARNED

Prefer 2–5 specific observations over vague reflection.

Bad:

> I learned a lot about blockchain.

Better:

> `{{specific_architecture_or_DX_lesson}}`

---

# 6. Visual content guidance

A project page may include:

- product screenshots
- terminal snippets
- architecture diagrams
- code excerpts
- transaction/receipt captures
- debugging artifacts
- issue screenshots
- notes
- before/after implementation diagrams

These support the editorial scrapbook feeling while remaining technical.

Do not use fake terminal output or fabricated artifacts for atmosphere.

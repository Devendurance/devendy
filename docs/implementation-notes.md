# Implementation Notes

These notes supplement `design.md`. They do not replace it.

Codex should preserve the existing stack where reasonable and avoid unnecessary rewrites.

---

# 1. Content/data model

Centralize content.

Do not hardcode project copy directly inside page components.

Recommended structure for a Next.js/TypeScript codebase:

```text
content/
  projects.ts
  contributions.ts
  experience.ts
  site.ts
```

or:

```text
content/
  projects/
    nostos.mdx
    omnisrouter.mdx
    signalcity.mdx
    providus.mdx
    metron.mdx
  contributions/
  experience/
```

If case studies are long, MDX/content files are preferable.

If case studies remain structured and concise, typed data objects are acceptable.

Use whichever approach best fits the existing repo.

---

# 2. Verification state

Every content type that can contain public claims should support verification state.

Example:

```ts
type VerificationState =
  | "verified"
  | "partially-verified"
  | "needs-verification";
```

Development-only safeguards are encouraged.

Example:

- show console warnings when a featured project still contains `{{placeholder}}`
- fail a content validation script when production content includes unresolved placeholders
- allow a deliberate `draft: true` state

Do not accidentally deploy literal placeholder copy.

---

# 3. Routing

Required responsibilities:

```text
/
  curated homepage

/work
  all projects

/work/[slug]
  case study

/contributions
  contribution archive

/about
  identity + philosophy + experience

/contact
  optional dedicated contact route

/notes or /writing
  optional editorial archive
```

Use static generation where appropriate.

Provide sensible `notFound()` behavior for invalid project slugs.

---

# 4. Components

Recommended component boundaries:

```text
SiteHeader
SiteFooter

Hero
SectionHeader
Annotation
EvidenceBadge

FeaturedWork
ProjectCard
ProjectGrid
ProjectMeta
ProjectEvidence
ProjectGallery
CaseStudySection
ArchitectureFlow

ContributionPreview
ContributionCard
ContributionList

ExperiencePreview
ExperienceItem

NotesPreview

ContactBlock
```

Avoid one-off components for every project unless a project truly requires a unique visual module.

The reference design can still feel handcrafted while using reusable primitives.

---

# 5. Featured work implementation

Project selection must be content-driven.

Do not do:

```tsx
<NostosCard />
<OmnisRouterCard />
<SignalCityCard />
```

Do:

```tsx
const featuredProjects = getFeaturedProjects();
return featuredProjects.map((project) => (
  <ProjectCard key={project.slug} project={project} />
));
```

Unique art direction can be controlled through project metadata:

```ts
presentation?: {
  variant?: "editorial" | "wide" | "compact";
  emphasis?: "light" | "dark";
  annotation?: string;
}
```

Do not encode factual claims inside presentation metadata.

---

# 6. Responsive behavior

The reference composition is desktop-rich.

Mobile must not become a shrunken collage.

Rules:

- preserve reading order in DOM
- stack overlapping visual elements when needed
- maintain comfortable body line length
- do not use tiny handwriting-style copy for essential information
- avoid horizontal overflow
- project images should retain meaningful crops
- CTAs need normal touch targets
- annotations can simplify on mobile

Test common widths:

- ~360
- ~390
- ~768
- ~1024
- wide desktop

---

# 7. Accessibility

Minimum requirements:

- semantic heading order
- visible keyboard focus
- proper button/link semantics
- alt text for meaningful images
- empty alt for purely decorative texture
- sufficient contrast
- no information encoded only by color
- respect `prefers-reduced-motion`
- avoid motion that moves text while reading
- labels for icon-only links
- accessible skip navigation

Handwritten/novelty type should never be used for long body text.

---

# 8. Motion restraint

Motion should support the tactile/editorial character without turning the portfolio into a demo reel.

Good:

- subtle card reveal
- small annotation drift
- controlled hover translation
- light underline/marker interaction
- gentle page transitions if already supported

Avoid:

- constant parallax
- cursor-following decoration everywhere
- large text wobble
- auto-rotating content
- scroll hijacking
- motion required to discover information

Respect reduced-motion preferences.

## Modal scroll locking

Lenis cancels `touchmove` while stopped, so a scroll lock must be taken only when a dialog is actually open, and released in the same effect cleanup.

Never lock on `pointerdown`. A swipe that starts on a preview card and never opens the dialog leaves the page locked until another dialog is opened and closed. Capture the scroll position when the dialog opens instead.

---

# 9. Performance

Priorities:

- optimize project imagery
- use framework image tooling when available
- avoid massive uncompressed scrapbook textures
- lazy-load below-fold media
- avoid unnecessary animation libraries
- subset/icon-optimize where possible
- minimize third-party scripts
- avoid loading full video embeds until interaction

The visual identity should not cost seconds of load time.

---

# 10. SEO / metadata

Update:

- site title
- description
- Open Graph metadata
- Twitter/X cards
- canonical URLs
- project page metadata
- sitemap
- robots directives
- structured data if appropriate

Project page title example:

`Nostos — Endy`

Description must use verified project copy only.

No "award-winning" metadata without evidence.

---

# 11. Social/contact links

Research supplied these observed public links:

- X: `https://x.com/geniusendy`
- Telegram: `https://t.me/devendurance`
- Calendly: `https://calendly.com/devendurance/30mins-with-endurance`
- Substack: `https://devendurance.substack.com/`

Treat them as observed inventory.

Before final production deployment:

- confirm they remain desired
- confirm they resolve correctly
- confirm whether Substack still belongs in the new site
- add verified GitHub/email if available

Keep social/contact config centralized.

---

# 12. Old-site migration

Audit the repo for strings related to:

- Pre-Growth Strategist
- before you spend
- services
- audits
- consultation
- founder
- viral
- high-performing
- converting
- newsletter
- ambassador

Do not blindly delete all matches.

Classify each as:

- remove
- rewrite
- move to Experience
- move to Writing
- retain as historical evidence

---

# 13. Visual adaptation from references

Use principles:

- notebook/editorial layout
- ruled/grid texture
- annotation system
- artifact-driven storytelling
- playful labels
- strong project imagery
- varied section density

Create original Endy vocabulary.

Potential annotation components:

```tsx
<Annotation label="WHAT BROKE" />
<Annotation label="VERIFIED ON" />
<Annotation label="BUILT WITH" />
<Annotation label="EVIDENCE" />
<Annotation label="CONTRIBUTED" />
```

Do not copy:

- Robin name lockup
- exact handwritten phrases
- taped Polaroid arrangement as a signature device
- smiley motif
- yellow/black project split
- exact project tabs
- exact navigation styling

---

# 14. Content validation

Before deployment, run a script or repository search for:

```text
{{
TODO
TBD
needs-verification
example_
```

A production build should contain no unresolved user-facing placeholders.

If a project lacks content, omit the field or mark the page as draft instead.

---

# 15. Testing

Use the repository's actual tooling.

At minimum verify:

- lint
- typecheck
- tests
- production build
- all routes
- 404 behavior
- mobile layouts
- keyboard navigation
- reduced motion
- social links
- project links
- image alt text
- no console errors
- no unresolved placeholders
- no stale marketing copy

Do not claim the revamp is complete until the available verification commands pass.

---

# 16. Future scalability

The architecture should handle:

- 20+ projects
- dozens of contributions
- richer experience history
- long-form technical notes
- multiple evidence types
- future AI/agent ecosystem work

without redesigning the content model.

Avoid building a CMS unless the existing project or Endy's workflow actually needs one.

Files/MDX/typed data are likely sufficient at this stage.

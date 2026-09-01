# Design System Inspired by Robin

## 1. Visual Theme & Atmosphere

This is a scrapbook-meets-desktop-app portfolio: every section is framed as its own little browser window (traffic-light dots, address-bar-style nav), sitting on a faint ruled-notebook-paper background, decorated with taped-down polaroids, sticker-like pill tags, and one recurring hand-drawn "circled" highlight used to call out the most important headline on a page. It reads as warm, personal, and craft-obsessed rather than corporate — closer to a physical desk covered in notes and photos than a typical minimal portfolio grid. Three type families each have a clearly assigned job (pixel display for short titles, clean sans for statement headlines, handwritten for body copy and asides), which is what keeps a fairly maximalist page from feeling chaotic.

**Key Characteristics**
- Every major section is framed like a mock browser/app window — rounded top corners, three colored traffic-light dots, a pill-style nav/tab bar
- A faint ruled-notebook-paper texture sits behind everything, reinforcing the "sketchbook" feel
- A wobbly, hand-drawn rectangle outline in orange is used as a one-off "circle this" highlight around the two most important headlines on the site (the name, and the contact CTA)
- Three distinct type roles: a blocky pixel/8-bit face for short section titles, a clean bold sans for longer statement headlines, and a casual handwritten face for body copy and small marginalia notes
- Photos are treated as taped-down polaroids — white frame, rotated slightly, small semi-transparent tape strips at the corners
- Pastel pill "stickers" (skill tags, status badges, stat chips, brand logo badges) carry a small hard shadow, like they're physically peeling off the page
- Full-bleed project sections use a diagonal-cut top edge and a colored corner "flag" tab reading PROJECT 0X — a strong recurring case-study pattern

## 2. Color Palette & Roles

### Primary
- **Ink** (`#1A1A1A`): All text, borders, browser-chrome outlines
- **Notebook Cream** (`#F8F5EC`): Page background, with a faint ruled-line texture

### Accent Colors
- **Circle Orange** (`#F0714A`): The hand-drawn highlight box, profile photo rings
- **Sticker Blue** (`#3D57DB`): "Open to work" status dot, Project 01 tab, one skill-tag pill
- **Deep Gold** (`#F1BC3C`): Forge project section background, Project 03 tab
- **Near-Black Panel** (`#121212`): Tandem project section background

### Pastel Pill Set
- **Mint** (`#A9E7C0`): "Made Things" tag, Prototyping skill pill
- **Pale Yellow** (`#F8E7A3`): "Sweat the Details" tag, Interaction Design skill pill, Chicago location tag
- **Pink** (`#F6C3DA`): User Research skill pill
- **Light Blue** (`#C7D6FB`): Motion Design skill pill

### Neutral Scale
- **Ink** (`#1A1A1A`): Text and borders
- **Notebook Cream** (`#F8F5EC`): Base background
- **Polaroid White** (`#FFFFFF`): Photo frame borders

### Surface & Borders
- **Window Border** (`#1A1A1A`, ~1.5px): Every browser-frame section container
- **Sketch Border** (`#F0714A`, ~3px, hand-jittered): The one-off circled-highlight boxes

## 3. Typography Rules

### Font Family
**Primary (Pixel Display):** Press Start 2P, monospace — blocky, 8-bit; reserved for short, all-caps section/page titles only
Fallback: 'VT323', monospace

**Secondary (Statement/UI):** General Sans, sans-serif — bold, clean, geometric; used for sentence-style headlines, nav, and buttons
Fallback: 'Inter Tight', Inter, sans-serif

**Tertiary (Handwritten):** Gochi Hand, cursive — casual marker-style script; used for body copy and small marginalia annotations
Fallback: 'Kalam', 'Caveat', cursive

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|-----------------|-------|
| Pixel Title | Press Start 2P | 28px | 400 | 32px | 0px | ROBIN, ABOUT, WAYLINE, LET'S TALK, CONTACT, FEATURED WORKS |
| Statement Headline | General Sans | 32px | 700 | 40px | -0.25px | Hero statement, Tandem/Forge project headlines |
| Section Label Chip | General Sans | 13px | 700 | 18px | 0.5px | "what's up" style mini chip titles |
| Nav Label | General Sans | 13px | 600 | 18px | 0.25px | Nav bar tabs |
| Button | General Sans | 13px | 700 | 18px | 0.25px | CTA button text |
| Body Handwritten | Gochi Hand | 18px | 400 | 28px | 0px | Paragraph copy |
| Annotation | Gochi Hand | 14px | 400 | 18px | 0px | Small marginalia ("my name is", "about me!") |
| Stat Number | General Sans | 28px | 800 | 30px | -0.5px | Results section stat callouts |

### Principles
- Press Start 2P is reserved exclusively for short (1-3 word), all-caps page/section titles — never for body text or anything that needs to stay easily legible at length
- General Sans carries every sentence-length headline, all UI chrome, and all buttons — it's the structural backbone under the two more decorative faces
- Gochi Hand is for anything that should feel like the designer's own voice — body paragraphs and small annotations — never for buttons or structural UI
- Keep annotation text slightly rotated (-2° to 3°) to reinforce the handwritten, marginalia feel
- Don't mix the pixel font into a sentence — it only ever appears as a short standalone label

## 4. Component Stylings

### Buttons

**Primary Button (Contact Me)**
- **Background:** `#1A1A1A`
- **Text Color:** `#FFFFFF`
- **Padding:** `12px 24px`
- **Border Radius:** `9999px` (pill)
- **Border:** none
- **Font:** General Sans, 13px, 700
- **Height:** `44px`
- **Icon:** Small colored square icon inline before the label
- **Box Shadow:** `2px 2px 0px rgba(26,26,26,0.2)` (small, hard, no blur — a "sticker" shadow)
- **Hover State:** Shifts up `1px`, shadow grows slightly to `3px 3px 0px`

**Secondary Link Button (View Project)**
- **Background:** transparent
- **Text Color:** `#1A1A1A`
- **Font:** General Sans, 13px, 700, underlined arrow suffix ("→")
- **Padding:** `4px 0px`

### Cards & Containers

**Browser Window Frame** (signature component — wraps nearly every section)
- **Background:** `#F8F5EC` with faint ruled-line texture
- **Border:** `1.5px solid #1A1A1A`
- **Border Radius:** `10px 10px 0px 0px` (top corners only)
- **Chrome Bar:** `36px` tall, holds 3 traffic-light dots (`#F2637A` red, `#F3C04D` yellow, `#5FBF6B` green) left-aligned, `8px` diameter each
- **Nav/Tab Row:** Pill-shaped tab items with icon + label, active tab gets a solid pastel fill

**Sketch-Circled Highlight** (signature, used twice on the site: name + contact headline)
- **Border:** `3px`, hand-jittered/wobbly path, `#F0714A`
- **Fill:** transparent
- **Contains:** A single short pixel-font title, nothing else
- **Usage Rule:** Never more than one per screen — it's a spotlight device, not a repeatable border style

**Pastel Pill / Sticker**
- **Background:** One of the Pastel Pill Set colors
- **Text Color:** `#1A1A1A`
- **Border:** `1.5px solid #1A1A1A`
- **Border Radius:** `9999px`
- **Padding:** `8px 16px`
- **Box Shadow:** `2px 2px 0px rgba(26,26,26,0.15)`
- **Decoration:** Small emoji or sticker icon overlapping one corner, rotated slightly

**Polaroid Photo Card**
- **Background:** `#FFFFFF`
- **Border:** none (the white frame itself is the border)
- **Padding:** `10px 10px 28px 10px` (extra bottom padding for the caption strip)
- **Border Radius:** `4px`
- **Rotation:** `-3° to 4°`
- **Tape Detail:** 1-2 semi-transparent tape-strip graphics at opposing corners, `40px × 16px`, slight rotation independent of the photo
- **Caption:** Small Gochi Hand text centered in the bottom strip

**Diagonal Project Block** (case-study section pattern)
- **Background:** `#121212` (Tandem) or `#F1BC3C` (Forge) — alternates per project
- **Top Edge:** Diagonal clip-path cut rather than a straight edge
- **Corner Tab:** Small colored flag shape, top-left, reading "PROJECT 0X" in Nav Label style
- **Contents:** Date stamp, Statement-style project name, one-line description, "View Project →" link, product/phone mockup image taped to one side
- **Text Color:** White on dark background, ink black on gold background

**Stat Callout Chip**
- **Background:** Pastel Pill Set color
- **Border:** `1.5px solid #1A1A1A`
- **Border Radius:** `16px`
- **Padding:** `20px 24px`
- **Contents:** Large Stat Number role, small caption beneath in Gochi Hand

### Inputs & Forms

**Contact Text Area** (extrapolated from the contact section's message box)
- **Background:** `#F8F5EC`
- **Border:** `1.5px solid #1A1A1A`
- **Border Radius:** `10px`
- **Padding:** `16px`
- **Font:** Gochi Hand, 16px (matches the site's handwritten, personal tone even in form fields)
- **Placeholder Color:** `rgba(26,26,26,0.4)`

### Navigation

**Primary Navigation**
- **Background:** `#F8F5EC`
- **Border:** `1.5px solid #1A1A1A`
- **Border Radius:** `9999px` (the whole nav bar is one large pill)
- **Layout:** Icon-labeled tabs left (Home, About, Case Study, Playground), colored dot icons + Contact button right
- **Active Tab:** Filled with a pastel color (yellow in the reference), rest stay outlined/transparent
- **Font:** General Sans, 13px, 600, small icon prefix per tab

## 5. Layout Principles

### Spacing System
**Base Unit:** `4px`
**Scale:** `4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px`

**Usage Context:**
- `4–12px`: Pill padding, tape/sticker positioning
- `16–24px`: Card padding, chip padding
- `32–48px`: Section-internal spacing
- `64–96px`: Section-to-section spacing, especially around the wavy hand-drawn dividers

### Grid & Container
**Max Width:** `900px` for the main scrolling column (this site reads as a single narrow centered column, not a wide multi-column layout)
**Column Strategy:** Hero and about sections stay single-column and centered; featured works and project blocks go full-bleed within the frame; skill tags and stat chips use a loose 2-column pill grid rather than a strict grid

### Whitespace Philosophy
Despite being visually dense with stickers, tape, and doodles, the layout keeps a single narrow reading column so nothing sprawls — density comes from decoration layered on top of a simple, generous vertical rhythm, not from cramming multiple columns side by side.

### Border Radius Scale
- `4px` – Polaroid photo corners
- `9999px` – Pills, nav bar, buttons
- `10px` – Browser window frame (top corners only), stat chips, contact text area

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow | Browser window frame itself, body text |
| Sticker | `2px 2px 0px rgba(26,26,26,0.15-0.2)` | Pills, buttons, stat chips — a small, hard, "peeling sticker" shadow |
| Photo Lift | Soft, low-opacity blurred shadow | Polaroid photos, to suggest they're physically taped above the page surface |
| Sketch | No shadow, hand-jittered stroke only | The circled-highlight boxes |

**Shadow Philosophy:** Depth here is tactile rather than architectural — it's meant to evoke physical paper objects (stickers, photos, tape) sitting on top of a flat notebook page, not glass panels floating in space. Shadows stay small and hard for "sticker" objects, soft only for the polaroids (which are meant to look genuinely lifted and taped down).

## 7. Do's and Don'ts

### Do
- Keep every major section framed in the browser-window chrome (traffic lights + tab bar) — it's the site's structural signature, not a one-off
- Use the hand-drawn circled highlight sparingly — at most once per screen, around the single most important short headline
- Rotate photos, tape strips, and pills slightly and independently — perfect alignment breaks the scrapbook feel
- Keep pixel-font titles short (1-3 words, all caps) — it becomes illegible and loses its charm at sentence length
- Let stickers and chips carry a small hard shadow; keep photos on a softer lift shadow — the two depth types shouldn't be swapped

### Don't
- Don't use the pixel font for body copy or long headlines
- Don't apply the circled sketch-highlight to more than one element per screen
- Don't give buttons a soft blurred shadow — they should use the same small hard "sticker" shadow as the pills
- Don't widen the main content column much past ~900px; this system is built around a narrow, personal, single-column read
- Don't drop the browser-chrome framing on inner pages (case study, playground, contact) — it's consistent site-wide, not just on the homepage

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|--------------|
| Mobile | 375px–599px | Nav pill collapses to icon-only tabs, profile photo rings drop from flanking the headline to stacking above it, project blocks stack image below text |
| Tablet | 600px–1023px | Layout mostly holds, browser-chrome frame padding tightens |
| Desktop | 1024px–1439px | Full layout as designed, ~900px centered column |
| Wide | 1440px+ | Extra cream margin either side, column width unchanged |

### Touch Targets
- **Minimum Size:** `44px × 44px`
- **Nav Tabs:** Fixed at `44px` height regardless of breakpoint

### Collapsing Strategy
- **Hero:** Flanking profile photos and side tags stack above/below the centered headline block below ~600px
- **Diagonal Project Blocks:** Image and text stack vertically below ~768px; the diagonal top-edge cut is preserved even on mobile since it's a core signature
- **Skill Tag Grid:** 2×2 pill grid becomes a single wrapped row
- **Nav:** Text labels drop first, keeping just icons, before collapsing to a hamburger below ~480px

## 9. Agent Prompt Guide

### Quick Color Reference
- **Text/Borders:** Ink (`#1A1A1A`)
- **Base:** Notebook Cream (`#F8F5EC`)
- **Highlight:** Circle Orange (`#F0714A`)
- **Pastel Set:** Mint (`#A9E7C0`), Pale Yellow (`#F8E7A3`), Pink (`#F6C3DA`), Light Blue (`#C7D6FB`)
- **Project Blocks:** Near-Black (`#121212`), Deep Gold (`#F1BC3C`)

### Iteration Guide
1. **Wrap every major section in the browser-window frame** (traffic-light dots + tab bar) — this is non-negotiable structural identity, not optional chrome.
2. **Use Press Start 2P only for short, all-caps titles** — General Sans handles every sentence-length headline instead.
3. **Gochi Hand is for body copy and marginalia only** — never for buttons, nav, or structural labels.
4. **The hand-drawn circled highlight appears at most once per screen** — reserve it for the single most important short headline.
5. **Pills and buttons get a small hard "sticker" shadow (`2px 2px 0px`)**; photos get a softer lift shadow instead — don't cross the two.
6. **Rotate photos, tape strips, and pills slightly and independently** (-3° to 4°) — never leave decorative elements perfectly aligned.
7. **Diagonal-cut project blocks alternate between the near-black and deep-gold backgrounds** and always carry a "PROJECT 0X" corner flag tab.
8. **Keep the main content column narrow (~900px max)** — this is a personal, single-column portfolio, not a wide dashboard layout.
9. **Skill tags and stat chips always carry a black border plus a small sticker shadow** — never render them borderless or flat.
10. **Polaroid photos always include at least one visible tape-strip graphic** — a photo without tape breaks the "taped to the page" illusion this system relies on.

# Techanthon

Techanthon is a premium dark creative-agency landing page built as a static front-end using plain HTML, CSS, and JavaScript, with GSAP ScrollTrigger for motion and Three.js for the hero sphere.

The experience is designed to feel cinematic and alive:

- a fixed top navigation
- a global liquid 3D sphere that travels across the page
- reveal-based typography
- asymmetric featured-work cards
- a pinned zoom-card sequence
- a fullscreen X transition
- a dense footer with CTA, link grid, and AI logos

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- [GSAP](https://gsap.com/) with ScrollTrigger
- [Three.js](https://threejs.org/)

No build step or framework is required. The page runs as a static site.

## File Structure

- [index.html](/C:/abcd/index.html)
  Main markup for the full one-page site. Contains the fixed nav, sphere mount point, all content sections, and footer.

- [style.css](/C:/abcd/style.css)
  Global theme, layout system, section styling, responsive rules, card presentation, logo-wall grid treatment, X-reveal visuals, and sphere container styling.

- [script.js](/C:/abcd/script.js)
  Interaction and animation logic, including:
  `rapidCounter(element)`, scroll reveals, card hover behavior, the Three.js sphere, the sphere journey timeline, the pinned zoom sequence, and the X transition.

- [assets](/C:/abcd/assets)
  Visual asset library, grouped into logos, case studies, campaign/client imagery, videos, and utility icons.

## Folder Breakdown

Inside [assets](/C:/abcd/assets):

- [assets/ai](/C:/abcd/assets/ai)
  AI platform logos used in the footer summary row.

- [assets/casestudies](/C:/abcd/assets/casestudies)
  Main editorial/project visuals used for Featured Work cards.

- [assets/casestudies/featured-work](/C:/abcd/assets/casestudies/featured-work)
  Additional case-study support images used in the zoom/card motion sequence.

- [assets/clients](/C:/abcd/assets/clients)
  Supporting campaign-style imagery. These are better suited to motion stacks and secondary visual moments than to the primary logo wall.

- [assets/trusted-section](/C:/abcd/assets/trusted-section)
  Clean SVG logos used in the Trusted By section.

- [assets/videos](/C:/abcd/assets/videos)
  Short motion clips used in the pinned card zoom sequence.

## High-Level Experience Flow

The page is designed as a continuous scroll narrative:

1. The user lands on a hero with a centered 3D sphere and floating words.
2. The sphere begins moving through the layout as the scroll progresses.
3. Large editorial statements and supporting copy reveal into view.
4. A logo wall establishes credibility.
5. Featured work appears in an offset two-column gallery.
6. A cinematic pinned sequence brings in stacked motion cards from depth.
7. Recognition and rewards are presented in a quieter editorial layout.
8. A large X opens into a colorful full-screen transition.
9. The experience closes with a bold footer CTA and link system.

## HTML Structure

The page structure in [index.html](/C:/abcd/index.html) is organized as follows:

- Fixed header: `.site-header`
- Floating persistent UI: `.floating-ui`
- Global sphere layer: `.sphere-stage` > `#sphereOrbit` > `#sphereCanvas`
- Main content wrapper: `.page`
- Footer: `.site-footer`

Main content sections:

1. `.hero`
2. `.statement`
3. `.about`
4. `.trusted`
5. `.featured`
6. `.zoom-sequence`
7. `.recognition`
8. `.x-transition`

## Visual System

The site follows a very constrained premium visual language:

- Background: pure black
- Text: pure white with muted transparency layers
- Typography:
  `Inter` for UI/body
  `Syne` for large editorial headings
- Borders:
  translucent white lines
- Pills:
  black translucent rounded surfaces with blur
- Texture:
  subtle SVG background pattern layered under everything
- Motion:
  almost entirely transform + opacity based for performance

## Responsive Layout

Responsive behavior is handled in [style.css](/C:/abcd/style.css) with breakpoints for tablet and mobile.

Main layout changes:

- stacked nav on smaller screens
- single-column featured work on tablet/mobile
- simplified logo wall grid on narrow screens
- stacked recognition layout
- simplified footer link columns
- smaller sphere container on mobile

## Section-by-Section Explanation

### 1. Hero

Location:
[index.html](/C:/abcd/index.html:43)

Purpose:
Introduces the brand with minimal UI and a large liquid sphere as the emotional centerpiece.

Contents:

- floating words: Different, Creative, Approach
- small eyebrow line
- scroll cue
- fixed nav above
- floating bottom-left and bottom-right controls

The hero itself does not contain the sphere mesh directly. The sphere lives in a fixed global layer so it can travel between sections.

### 2. Emotion Statement

Location:
[index.html](/C:/abcd/index.html:56)

Purpose:
Creates a large editorial pause after the hero and before the about section.

Behavior:

- centered large display text
- reveal animation on scroll
- rapid counter effect applied to its lines when revealed

### 3. About

Location:
[index.html](/C:/abcd/index.html:65)

Purpose:
Provides studio positioning and introduces a human image element.

Contents:

- About Us pill CTA
- two descriptive paragraphs
- team image using `assets/team-photo.jpg`

The sphere remains visually connected to this area from the right side through the global scroll journey.

### 4. Trusted By

Location:
[index.html](/C:/abcd/index.html:82)

Purpose:
Adds credibility using a structured logo wall.

Contents:

- left-side heading
- large pill containing the word `leaders`
- right-side grid of SVG logos

Design details:

- semi-transparent grid lines
- different row spans to create visual rhythm
- corner plus-sign treatment via pseudo-elements

### 5. Featured Work

Location:
[index.html](/C:/abcd/index.html:101)

Purpose:
Showcases project/campaign imagery in a premium asymmetric gallery.

Layout:

- two columns
- column 1 has 4 cards
- column 2 has 3 cards
- second column starts lower to create offset pacing

Card behavior:

- image zoom on hover
- title and arrow at bottom-left
- description fades in on hover
- arrow changes from `↗` to `→`
- title text scrambles through `rapidCounter`

### 6. Zoom Sequence

Location:
[index.html](/C:/abcd/index.html:159)

Purpose:
Creates a cinematic scroll-controlled interlude with depth and motion.

Structure:

- left-side 3-line copy
- right-side stack of absolutely-positioned cards
- cards contain both videos and still visuals

Behavior:

- section is pinned with ScrollTrigger
- cards scale in from deep Z-space
- earlier cards fade/scale out as new ones arrive
- copy reveals at the beginning of the sequence

### 7. Recognition + Rewards

Location:
[index.html](/C:/abcd/index.html:175)

Purpose:
Presents awards in a quieter editorial format after the high-motion gallery and zoom sequence.

Contents:

- large left-aligned title
- small `5G` superscript attached to Recognition
- reward list with numeric labels and divider lines

### 8. X Transition

Location:
[index.html](/C:/abcd/index.html:206)

Purpose:
Acts as a dramatic visual reset before the footer.

Behavior:

- section is pinned
- small central X scales massively
- rotates slightly counter-clockwise
- colorful gradient background fades in behind it
- centered line of text appears mid-transition
- color fades back out before the footer

### 9. Footer

Location:
[index.html](/C:/abcd/index.html:214)

Purpose:
Closes the experience with a strong CTA and dense navigation system.

Contents:

- large CTA block
- `GET IN TOUCH` pill
- `TO + GETHER` lockup
- 3-column link grid
- AI summary prompt row with logos
- footer brandline and menu pill

## The 3D Sphere

The 3D sphere is the core visual system of the page.

### Where It Lives

- HTML mount point:
  [index.html](/C:/abcd/index.html:37)

- Sphere container styling:
  [style.css](/C:/abcd/style.css:231)

- JavaScript initialization:
  [script.js](/C:/abcd/script.js:119)

### How It Works

The sphere is created inside `setupSphereStage()` in [script.js](/C:/abcd/script.js:119).

That function:

- creates a Three.js renderer attached to `#sphereCanvas`
- sets up a scene, camera, and multiple lights
- creates a high-resolution `THREE.SphereGeometry(1.3, 72, 72)`
- applies `THREE.MeshPhysicalMaterial` for a glass/liquid feel
- adds a secondary glow shell around the sphere
- continuously deforms vertices to simulate organic surface movement
- uses raycasting to detect pointer hover
- creates an inward dent where the pointer intersects the sphere
- moves the sphere across the page with a GSAP timeline

### Sphere Motion Path

The sphere movement is handled by `sphereJourney` in [script.js](/C:/abcd/script.js:233).

It moves through four main phases:

1. centered in the hero
2. shifted to the right as an oversized edge presence
3. moved left across the layout
4. brought back near center/lower area
5. pushed off toward the top-left before recognition

This is done by animating a `state` object that controls:

- horizontal position in viewport units
- vertical position in viewport units
- scale
- opacity

That state is then applied to `.sphere-orbit` via CSS transforms.

## Animation System

All motion logic is inside [script.js](/C:/abcd/script.js).

Main animation modules:

- `rapidCounter(element)`
  Scramble/decryption-style text effect.

- `triggerRapidWithin(scope)`
  Finds all rapid-enabled items inside a revealed block and triggers the effect once.

- `setupRapidInteractions()`
  Adds hover/focus scramble interactions to elements marked with `data-rapid`.

- `setupRevealAnimations()`
  Handles reveal-on-scroll for all elements marked with `data-reveal`.

- `setupCardHoverStates()`
  Changes card arrows and triggers title scrambles.

- `setupSphereStage()`
  Creates and animates the Three.js sphere.

- `setupZoomSequence()`
  Pins the zoom section and animates stacked cards in 3D.

- `setupXTransition()`
  Pins and animates the X reveal.

- `setupFooterReveal()`
  Brings the footer into view with a reveal animation.

## Rapid Counter Effect

The text scramble effect is defined near the top of [script.js](/C:/abcd/script.js:5).

Behavior:

- stores the original text in `data-original`
- rapidly swaps characters with random alphanumerics
- progressively restores the correct text
- uses `requestAnimationFrame` for smooth updates

Applied to:

- brand text
- nav words
- hero floating words
- section headings
- pill text
- work card titles
- zoom-sequence copy
- recognition labels
- footer link text

## Asset Assignment Strategy

The assets were not used randomly. They were mapped by visual role.

### Trusted By Logos

Used from:
[assets/trusted-section](/C:/abcd/assets/trusted-section)

Reason:
These are already clean SVG logo assets and read well at small sizes in a structured grid.

### Featured Work Cards

Used from:
[assets/casestudies](/C:/abcd/assets/casestudies)

Assigned images:

- `case-study-aether1.webp`
- `case-study-bella.webp`
- `case-study-cmcc.jpg`
- `case-study-totem.jpg`
- `case-study-david-lee.jpg`
- `case-study-jasper.webp`
- `case-study-lando.jpg`

Reason:
These have the strongest editorial/project feel and work best as full-bleed hero card art.

### About Image

Used from:
[assets/team-photo.jpg](/C:/abcd/assets/team-photo.jpg)

Reason:
This is the only clearly human/team-oriented portrait asset in the library.

### Zoom Sequence Assets

Used from:

- [assets/videos](/C:/abcd/assets/videos)
- [assets/clients](/C:/abcd/assets/clients)
- [assets/casestudies/featured-work](/C:/abcd/assets/casestudies/featured-work)

Reason:
The pinned motion sequence benefits from mixing moving media with supporting campaign stills.

### Footer AI Logos

Used from:
[assets/ai](/C:/abcd/assets/ai)

Reason:
These already match the footer prompt about asking AI for a summary.

## CSS Architecture

The CSS is written as a single stylesheet rather than split modules.

Key areas:

- global variables under `:root`
- base resets and typography
- header and floating controls
- sphere layer sizing and positioning
- section-specific layouts
- card treatments
- grid/logo wall styling
- pinned sequence presentation
- footer layout
- tablet/mobile breakpoints

The most important performance-related decision is that the animated UI leans on:

- `transform`
- `opacity`
- fixed layers
- `will-change` on heavy motion elements

## External Dependencies

Loaded via CDN in [index.html](/C:/abcd/index.html:297):

- GSAP core
- GSAP ScrollTrigger
- Three.js

Important note:
The page requires an internet connection for these CDN scripts unless you replace them with local copies.

## How To Run

This is a static project.

### Option 1

Open [index.html](/C:/abcd/index.html) directly in a browser.

### Option 2

Serve the folder locally.

Example:

```bash
python -m http.server 8000
```

Then visit:

`http://localhost:8000`

## Editing Guide

If you want to customize the project, here is the safest place to make each kind of change:

- Change copy:
  [index.html](/C:/abcd/index.html)

- Change colors, spacing, borders, typography:
  [style.css](/C:/abcd/style.css)

- Change animations and timings:
  [script.js](/C:/abcd/script.js)

- Change sphere size and placement:
  [style.css](/C:/abcd/style.css:238) and [script.js](/C:/abcd/script.js:188)

- Change sphere geometry/material:
  [script.js](/C:/abcd/script.js:152)

- Swap work-card images:
  Featured Work section in [index.html](/C:/abcd/index.html:115)

- Swap logo-wall brands:
  Trusted section in [index.html](/C:/abcd/index.html:89)

- Swap zoom-sequence media:
  Zoom sequence in [index.html](/C:/abcd/index.html:165)

## Current Limitations

- The sphere is a stylized liquid/glass sphere, not a full fluid simulation.
- Scroll timing may need tuning depending on browser/device.
- CDN dependency means offline use needs local library copies.
- There is no custom asset preloader yet.
- There is no build pipeline, linting, or bundling setup because the project is intentionally static and lightweight.

## Summary

This project is a handcrafted scroll-driven landing page that combines:

- editorial layout
- premium dark UI treatment
- real-time 3D
- hover/reactive text effects
- cinematic GSAP transitions

The most important implementation idea is that the sphere is global and persistent, which lets the page feel like one connected animated system instead of separate isolated sections.

---
name: TactView
description: A mission engine for mixed teams of unmanned vehicles and soldiers, shown as an expo stand wall.
colors:
  board: "#0d0c0a"
  gold: "#b78947"
  gold-light: "#d6b27a"
  gold-dim: "#7a6743"
  ink: "#17120a"
  cream: "#ebe3d2"
  bezel: "#000000"
  rule-on-board: "rgba(176, 133, 77, 0.18)"
typography:
  display:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(calc(64 * var(--unit)), 11vw, calc(168 * var(--unit)))"
    fontWeight: 900
    lineHeight: 0.82
  headline:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(calc(48 * var(--unit)), 7vw, calc(108 * var(--unit)))"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(calc(52 * var(--unit)), 6.2vw, calc(96 * var(--unit)))"
    fontWeight: 900
    lineHeight: 0.86
  subtitle:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(calc(26 * var(--unit)), 2.4vw, calc(36 * var(--unit)))"
    fontWeight: 900
    lineHeight: 1.1
  plaque:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "calc(22 * var(--unit))"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
  body-lead:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(calc(18 * var(--unit)), 1.5vw, calc(22 * var(--unit)))"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "calc(16 * var(--unit))"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "calc(15 * var(--unit))"
    fontWeight: 600
    lineHeight: 1
rounded:
  none: "0px"
spacing:
  unit: "max(1px, 100vw / 1440)"
  wall-inset: "clamp(calc(20 * var(--unit)), 3.4vw, calc(48 * var(--unit)))"
  gap-sm: "calc(14 * var(--unit))"
  gap-md: "calc(24 * var(--unit))"
  gap-lg: "calc(28 * var(--unit))"
  wall-top: "clamp(calc(56 * var(--unit)), 7vw, calc(104 * var(--unit)))"
  wall-bottom: "clamp(calc(64 * var(--unit)), 7vw, calc(112 * var(--unit)))"
components:
  plaque:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold-light}"
    typography: "{typography.plaque}"
    rounded: "{rounded.none}"
    padding: "calc(17 * var(--unit)) calc(18 * var(--unit))"
  plaque-hover:
    backgroundColor: "{colors.bezel}"
  plaque-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.plaque}"
    rounded: "{rounded.none}"
    padding: "calc(17 * var(--unit)) calc(18 * var(--unit))"
  plaque-gold-hover:
    backgroundColor: "{colors.gold-light}"
  nav-link:
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    padding: "calc(8 * var(--unit)) 0"
  nav-link-hover:
    textColor: "{colors.gold-light}"
  monitor:
    backgroundColor: "{colors.bezel}"
    rounded: "{rounded.none}"
    padding: "clamp(calc(6 * var(--unit)), 0.7vw, calc(10 * var(--unit)))"
  monitor-control:
    backgroundColor: "rgba(0, 0, 0, 0.72)"
    textColor: "{colors.cream}"
    padding: "calc(8 * var(--unit)) calc(12 * var(--unit))"
  monitor-control-hover:
    textColor: "{colors.gold-light}"
  concept-line:
    textColor: "{colors.gold-dim}"
    typography: "{typography.subtitle}"
  concept-line-active:
    textColor: "{colors.cream}"
  diagram-engine:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold-light}"
    padding: "calc(14 * var(--unit)) calc(22 * var(--unit))"
---

# Design System: TactView

## Overview

**Creative North Star: "The Expo Stand"**

The page is the company's stand in an exhibition hall: a black fascia board carrying the gold wordmark, then walls of painted gold and matte black, laid out on a module of whole panels. The operator's screen is mounted flush in the wall as a plain black bezel. Everything is meant to read from across a hall first and up close second, so hierarchy comes from size, case and position alone, never from boxes.

Structure is the only ornament. The bezels and the one-weight lines of the system diagram are the decoration; there are no cards, no rounding, no icons and no surface effects beyond a monitor's soft drop and the gold wall's soft top light. Gold walls carry near-black cut-vinyl capitals; black walls carry gold capitals. Sentences are short and set in a plain grotesque. The whole stand is drawn in one wall unit, so on a large screen it grows as one composition instead of spreading out.

Motion behaves like a panel being swapped: short ease-out snaps on state change, a wipe when a monitor changes film, and nothing that floats in on scroll.

**Key Characteristics:**

- Six-panel wall module that recomposes by whole panels (6, 3, 1).
- Two wall materials only: evenly painted gold and matte black, alternating down the page, bounded by heavy black board edges.
- Every length in one wall unit (1440 px design width); above 1440 px the stand scales as a whole.
- Heavy condensed uppercase display type as cut vinyl; Archivo for every sentence.
- Monitors as flush black bezels; the operator's screen is the picture.
- One dark plaque per wall for the action.

## Colors

A two-material palette: painted gold and matte black board, with ink and cream as the type on each.

### Primary

- **Painted Gold** (gold): the gold wall material, an even painted field under the wall light; the display colour on black walls; the progress fill; the footer text. Also the close's gold plaque, flat with no light.
- **Lit Gold** (gold-light): the lit state. Hover colour for nav, concept lines and a monitor's buttons, the dark plaque's lettering, the diagram engine's lettering, the focus ring on black and inside a monitor.
- **Unlit Gold** (gold-dim): concept lines not currently playing; scrollbar thumb. Used only at display sizes, where its contrast on board holds.

### Neutral

- **Stand Board** (board): the fascia and every black wall; the page background.
- **Cut-Vinyl Ink** (ink): all type on gold; the dark plaque; the diagram's engine block and its connecting lines; the focus ring on gold.
- **Hall Cream** (cream): sentences and nav on black.
- **Bezel Black** (bezel): monitor bezels, the 6-unit board edges under the fascia and above the footer, the dark plaque's hover.
- **Rule on Board** (rule-on-board): the 1-unit rules of the concept list and the progress track.

### Named Rules

**The Two Materials Rule.** A wall is gold or black, edge to edge. No third surface and no tinted panel; the only gradient is the gold wall's own light: a short shadow lip under the board above it (about 9 units), then a soft top light fading by mid-wall. Contrast between sections comes from switching material.

**The Painted Wall Rule.** Gold is an even painted field, lit softly from above (the wall light: a pale cream wash at the top fading out by 45%, a faint dark settle at the foot). No grain, noise or texture on any surface, and no line between panels: a line beside a sentence makes it harder to read.

## Typography

**Display Font:** Big Shoulders Display (with Archivo Narrow, sans-serif), self-hosted, variable 100 to 900
**Body Font:** Archivo (with sans-serif), self-hosted, variable

**Character:** Heavy condensed capitals cut like stand vinyl, legible across a room; a calm grotesque for the few sentences beneath them.

### Hierarchy

Sizes are in wall units (1 unit = 1px at 1440 px wide and below, larger above).

- **Display** (900, 64 to 168 units at 11vw, 0.82, uppercase): the close's headline only.
- **Headline** (900, 48 to 108 units at 7vw, 0.86, uppercase): the hero's two vinyl lines across the full width; 34 to 80 units at 10.4vw on phones.
- **Title** (900, 52 to 96 units at 6.2vw, 0.86, uppercase): wall titles, spanning all panels.
- **Subtitle** (900, 26 to 36 units at 2.4vw, uppercase): system node names. The engine's group names are set at 32 to 44 units (2.8vw), its concept lines at 800, 22 to 28 units (1.9vw), 0.95.
- **Plaque** (800, 22 units, 1, 0.04em, uppercase): the action plaque; on the gold plaque carrying an address, sentence case at 0.01em.
- **Body Lead** (400, 18 to 22 units at 1.5vw, 1.4): the close sentence; the hero sentence at 500, 17 to 22 units, 1.4.
- **Body** (400 to 500, 16 units, 1.45, max 34ch): every short sentence under a heading.
- **Label** (600, 15 units, 1): fascia nav; 13 units for a monitor's buttons, 14 for the footer.

### Named Rules

**The Size, Case and Place Rule.** Hierarchy is made by size, uppercase display and position on the panel grid. No boxes, badges or coloured labels to mark importance.

**The Vinyl Contrast Rule.** On gold, display type is ink; on black, display type is gold. Cream is for sentences on black only.

## Layout

Every length is written in the wall unit, `max(1px, 100vw / 1440)`: at 1440 px and below one unit is one pixel and the fluid clamps behave as usual; above 1440 px type, gaps, rules and bezels grow together, so the stand keeps its proportions on a large screen instead of thinning out.

The wall is a CSS grid of `--panel-count` equal columns inside a side inset of 20 to 48 units at 3.4vw. The grid places what hangs on a wall and draws no lines. Elements span whole panels: under the headline, the hero's sentence (one wide block on the left) and its monitor under it take five of six, and the "Get in touch" plaque stands in the sixth at the monitor's foot; the engine's concept list takes two, its monitor four; the diagram four, the simulator two (its clip above its heading).

Responsive behaviour recomposes by whole panels: six panels above 1200px, three up to 900px, one below 900px, so every element keeps whole panels. On wide, short screens (16:9 and wider, above 1200px), the headline takes one line across the wall and the hero film is sized to the screen's height, so the whole film and its captions sit in the first screen. At three panels the hero side panel becomes a row under the monitor, and the engine's monitor spans the wall with its concept list under it. At one panel the fascia stacks centred and drops the emblem, and the diagram becomes a single vertical line.

Vertical rhythm is generous and fluid: wall titles sit on 56 to 104 units above, walls close with 64 to 112 units, the close wall on 72 to 128 units. Gaps inside a panel are 14, 24 and 28 units.

**The Whole Panel Rule.** Every element starts and ends on a panel boundary. Nothing spans a fractional panel, and the layout never breaks the module to fit content.

**The One Unit Rule.** No raw pixel lengths. Every size, gap, line and shadow is a multiple of `--unit`, so the composition scales as one. The one exception is the wordmark raster, capped at its native 186px height so it is never drawn blurred.

## Elevation & Depth

Flat. The walls are surfaces in one plane; the gold wall's top light is ambient, not depth. Depth exists only where a monitor is mounted, which casts one soft drop.

### Shadow Vocabulary

- **Monitor drop** (`box-shadow: 0 calc(22 * var(--unit)) calc(40 * var(--unit)) calc(-24 * var(--unit)) rgba(20, 12, 0, 0.75)`): under every monitor bezel, nowhere else.

### Named Rules

**The One Drop Rule.** Only monitors cast a shadow. Plaques, the diagram's engine block and text sit flat on the wall. On the black wall a drop cannot be seen, so a monitor there is edged instead with a 1-unit line of unlit gold, which keeps a dark film reading as a screen.

## Shapes

Square everywhere (0px radius). The form language is rectangles cut from the wall: bezels, plaques and the engine block are hard-edged slabs of black or ink. Lines are thin and uniform: concept rules and diagram connectors are 1 unit. Heavier rules are reserved for structure that would be physical on a stand: 6-unit black board edges under the fascia and above the footer, a 4-unit progress track under the engine's monitor, and 2 units for the plaque's dash and the nav's hover underline.

**The Ligne-Claire Rule.** Every drawn line in content (list rules, diagram) is 1 unit. Do not add a heavier line to emphasise something; use size or material instead.

## Components

### Buttons (Plaques)

Character: a dark stand sign with one cut dash, the only call to action on its wall.

- **Shape:** square (0px).
- **Dark plaque:** ink slab, lit-gold uppercase display lettering at 22 units, padding 17 by 18 units, a 22 by 2 unit dash after the label in the text colour.
- **Hover:** background goes to bezel black, the dash extends to 34 units over 200ms with `cubic-bezier(0.16, 1, 0.3, 1)`; colours change over 160ms ease-out.
- **Gold plaque:** flat painted-gold slab with ink lettering, sentence case; hover lights to lit gold. Used on a black wall, where the dark plaque would disappear.
- **Focus:** 3-unit lit-gold outline offset 3 units; ink outline on gold walls; on a monitor's film and buttons lit gold, offset 0.

### Navigation (Fascia)

- **Fascia:** 112-unit black board, three columns: emblem left (58 units), wordmark image centred (76 units tall), nav right; a 6-unit black board edge below.
- **Links:** cream Archivo 600 at 15 units, 2-unit transparent underline; hover turns text and underline lit gold over 160ms.
- **Phones:** single centred column, emblem hidden, wordmark at min(72vw, 360 units).

### Monitor

A flush black bezel (6 to 10 units at 0.7vw) around a 2:1 film, with the monitor drop. Each film is `/films/<name>.mp4` at its full 2560 by 1280 resolution, with its poster `/films/<name>.jpg`. A film plays, muted and looping, while at least 35% of it is in view. Two text buttons sit side by side in its bottom right corner, "Pause" (reading "Play" while paused) and "Full screen" (13 units, cream on 72% black, lit gold on hover), revealed on hover or keyboard focus. On touch, where they are always shown, they leave the film: a slim row under the monitor, right-aligned to its edge, 8 units below it (below the engine's progress track, which stays 14 units under the film). A visitor's pause holds when the film scrolls out of view and back; choosing another concept plays its film. With reduced motion films do not autoplay and show the browser's own controls in place of the two buttons.

### Concept Reel (signature)

The engine wall's concepts beside one monitor (under it at three panels and fewer), in three groups: Plans (four films), Adapts (three) and Cut off (six). Group names are heavy uppercase lines between 1-unit rules, unlit gold, the open group in gold; only the open group shows its concept lines, smaller uppercase in unlit gold, the playing one cream. The films caption themselves, so the wall shows no sentence of its own; each concept's title and sentence are its film's accessible description. A film replays until the visitor chooses another concept; nothing advances by itself. Choosing a group plays its first concept. The monitor wipes in from the top when its film changes (360ms), and a 4-unit track in the rule colour beneath fills with gold as the film plays. The list is never taller than the monitor beside it: beside the monitor its spacing scales with the width as the monitor does (group names 10 to 13 units at 0.85vw above and below, concept lines 4 to 6 units at 0.4vw), which holds six lines in one group at every six-panel width; under the monitor the spacing is 14 and 7 units.

### System Diagram (signature)

Node names in subtitle type with a body sentence under each; the engine is an ink block with lit-gold lettering; nodes are joined by 1-unit ink connectors. On phones it collapses to one vertical 1-unit line with a short tick per node.

## Do's and Don'ts

### Do:

- **Do** build every section as a full-width gold or black wall on the panel grid, which draws no lines.
- **Do** span whole panels and recompose 6, 3, 1 at 1200px and 900px.
- **Do** write every length as a multiple of `--unit` so the stand scales as one above 1440 px.
- **Do** paint gold walls as an even field under the wall light.
- **Do** set headings as heavy uppercase Big Shoulders Display: ink on gold, gold on black.
- **Do** keep sentences in Archivo at 16 to 22 units and under 34ch beside a monitor.
- **Do** show product films in a flush black bezel with the monitor drop.
- **Do** keep one plaque per wall; dark on gold, gold on black.
- **Do** animate state changes as short ease-out snaps (160 to 360ms) and disable them under reduced motion.

### Don't:

- **Don't** put grain, noise or any texture on a wall or plaque.
- **Don't** round any corner.
- **Don't** put content in cards, outlined boxes or tinted panels; the wall is the container.
- **Don't** add icons or glyphs; the plaque's dash is a drawn line.
- **Don't** cast a shadow from anything but a monitor.
- **Don't** draw content lines heavier than 1 unit; heavy black rules are only the board edges.
- **Don't** reveal content on scroll or float elements in.
- **Don't** use unlit gold for sentences or small text; it is for display-size inactive states only.

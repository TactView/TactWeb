---
name: TactView
description: A mission engine for mixed teams of unmanned vehicles and soldiers, shown as an expo stand wall.
colors:
  board: "#0d0c0a"
  gold: "#b0854d"
  gold-light: "#d6b27a"
  gold-dim: "#7a6743"
  ink: "#17120a"
  cream: "#ebe3d2"
  bezel: "#000000"
  seam-on-gold: "rgba(48, 32, 8, 0.32)"
  seam-on-board: "rgba(176, 133, 77, 0.18)"
typography:
  display:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(64px, 11vw, 168px)"
    fontWeight: 900
    lineHeight: 0.82
  headline:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(48px, 7vw, 108px)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(52px, 6.2vw, 96px)"
    fontWeight: 900
    lineHeight: 0.86
  subtitle:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "clamp(26px, 2.4vw, 36px)"
    fontWeight: 900
    lineHeight: 1.1
  plaque:
    fontFamily: "Big Shoulders Display, Archivo Narrow, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
  body-lead:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 22px)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
rounded:
  none: "0px"
spacing:
  wall-inset: "clamp(20px, 3.4vw, 48px)"
  gap-sm: "14px"
  gap-md: "24px"
  gap-lg: "28px"
  wall-top: "clamp(56px, 7vw, 104px)"
  wall-bottom: "clamp(64px, 7vw, 112px)"
components:
  plaque:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold-light}"
    typography: "{typography.plaque}"
    rounded: "{rounded.none}"
    padding: "17px 18px"
  plaque-hover:
    backgroundColor: "{colors.bezel}"
  plaque-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.plaque}"
    rounded: "{rounded.none}"
    padding: "17px 18px"
  plaque-gold-hover:
    backgroundColor: "{colors.gold-light}"
  nav-link:
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    padding: "8px 0"
  nav-link-hover:
    textColor: "{colors.gold-light}"
  monitor:
    backgroundColor: "{colors.bezel}"
    rounded: "{rounded.none}"
    padding: "clamp(6px, 0.7vw, 10px)"
  concept-line:
    textColor: "{colors.gold-dim}"
    typography: "{typography.subtitle}"
  concept-line-active:
    textColor: "{colors.cream}"
  diagram-engine:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold-light}"
    padding: "14px 22px"
---

# Design System: TactView

## Overview

**Creative North Star: "The Expo Stand"**

The page is the company's stand in an exhibition hall: a black fascia board carrying the textured gold wordmark, then walls of sanded gold and matte black, each divided into whole panels by hairline seams. The operator's screen is mounted flush in the wall as a plain black bezel. Everything is meant to read from across a hall first and up close second, so hierarchy comes from size, case and the seams alone, never from boxes.

Structure is the only ornament. The seams, the bezels and the one-weight lines of the system diagram are the decoration; there are no cards, no rounding, no icons and no surface effects beyond a monitor's soft drop and the gold's grain. Gold walls carry near-black cut-vinyl capitals; black walls carry gold capitals. Sentences are short and set in a plain grotesque.

Motion behaves like a panel being swapped: short ease-out snaps on state change, a wipe when a monitor changes film, and nothing that floats in on scroll.

**Key Characteristics:**
- Six-panel wall module that recomposes by whole panels (6, 3, 1).
- Two wall materials only: grained gold and matte black, alternating down the page, bounded by heavy black board edges.
- Heavy condensed uppercase display type as cut vinyl; Archivo for every sentence.
- Monitors as flush black bezels; the operator's screen is the picture.
- One dark plaque per wall for the action.

## Colors

A two-material palette: sanded gold and matte black board, with ink and cream as the type on each.

### Primary
- **Sanded Gold** (gold): the gold wall material, always carrying the grain texture; the display colour on black walls; the progress fill; the footer text. Also the close's gold plaque.
- **Lit Gold** (gold-light): the lit state. Hover colour for nav and concept lines, the dark plaque's lettering, the diagram engine's lettering, the focus ring on black.
- **Unlit Gold** (gold-dim): concept lines not currently playing; scrollbar thumb. Used only at display sizes, where its contrast on board holds.

### Neutral
- **Stand Board** (board): the fascia and every black wall; the page background.
- **Cut-Vinyl Ink** (ink): all type on gold; the dark plaque; the diagram's engine block and its connecting lines; the focus ring on gold.
- **Hall Cream** (cream): sentences and nav on black.
- **Bezel Black** (bezel): monitor bezels, the 6px board edges under the fascia and above the footer, the dark plaque's hover.
- **Seam on Gold / Seam on Board** (seam-on-gold, seam-on-board): the 1px panel seams, the concept list rules and the progress track.

### Named Rules
**The Two Materials Rule.** A wall is gold or black, edge to edge. No third surface, no tinted panel, no gradient; contrast between sections comes from switching material.

**The Grain Belongs to Gold Rule.** Every gold surface (wall or plaque) carries the grain texture; black never does.

## Typography

**Display Font:** Big Shoulders Display (with Archivo Narrow, sans-serif), self-hosted, variable 100 to 900
**Body Font:** Archivo (with sans-serif), self-hosted, variable

**Character:** Heavy condensed capitals cut like stand vinyl, legible across a room; a calm grotesque for the few sentences beneath them.

### Hierarchy
- **Display** (900, clamp(64px, 11vw, 168px), 0.82, uppercase): the close's headline only.
- **Headline** (900, clamp(48px, 7vw, 108px), 0.86, uppercase): the hero's two vinyl lines across the full width; clamp(34px, 10.4vw, 80px) on phones.
- **Title** (900, clamp(52px, 6.2vw, 96px), 0.86, uppercase): wall titles, spanning all panels.
- **Subtitle** (800 to 900, clamp(26px, 2.4vw, 36px), uppercase): concept lines and system node names.
- **Plaque** (800, 22px, 1, 0.04em, uppercase): the action plaque; on the gold plaque carrying an address, sentence case at 0.01em.
- **Body Lead** (400, clamp(18px, 1.5vw, 22px), 1.4): the close sentence; the hero sentence at 500 17px/1.45.
- **Body** (400 to 500, 16px, 1.45, max 34ch): every short sentence under a heading.
- **Label** (600, 15px, 1): fascia nav; 13px for the monitor's full-screen button, 14px for the footer.

### Named Rules
**The Size, Case and Seam Rule.** Hierarchy is made by size, uppercase display and position on the panel grid. No boxes, badges or coloured labels to mark importance.

**The Vinyl Contrast Rule.** On gold, display type is ink; on black, display type is gold. Cream is for sentences on black only.

## Layout

The wall is a CSS grid of `--panel-count` equal columns inside a side inset of clamp(20px, 3.4vw, 48px). Each panel boundary is drawn as a 1px seam running the full height of the wall, plus a closing seam on the right edge. Elements span whole panels: the hero monitor takes five of six, its sentence and plaque the sixth; the engine's concept list takes two, its monitor four; the diagram five, the simulator one.

Responsive behaviour recomposes by whole panels: six panels above 1200px, three up to 900px, one below 900px, so no seam ever runs through a sentence. At three panels the hero side panel becomes a row under the monitor; at one panel the engine's monitor moves above its concept list, the fascia stacks centred and drops the emblem, and the diagram becomes a single vertical line.

Vertical rhythm is generous and fluid: wall titles sit on clamp(56px, 7vw, 104px) above, walls close with clamp(64px, 7vw, 112px), the close wall on clamp(72px, 8vw, 128px). Gaps inside a panel are 14, 24 and 28px.

**The Whole Panel Rule.** Every element starts and ends on a seam. Nothing spans a fractional panel, and the layout never breaks the module to fit content.

## Elevation & Depth

Flat. The walls are surfaces in one plane; depth exists only where a monitor is mounted, which casts one soft drop.

### Shadow Vocabulary
- **Monitor drop** (`box-shadow: 0 22px 40px -24px rgba(20, 12, 0, 0.75)`): under every monitor bezel, nowhere else.

### Named Rules
**The One Drop Rule.** Only monitors cast a shadow. Plaques, the diagram's engine block and text sit flat on the wall.

## Shapes

Square everywhere (0px radius). The form language is rectangles cut from the wall: bezels, plaques and the engine block are hard-edged slabs of black or ink. Lines are thin and uniform: panel seams, concept rules and diagram connectors are all 1px. Heavier rules are reserved for structure that would be physical on a stand: 6px black board edges under the fascia and above the footer, a 4px progress track under the engine's monitor, and 2px for the plaque's dash and the nav's hover underline.

**The Ligne-Claire Rule.** Every drawn line in content (seams, list rules, diagram) is 1px. Do not add a heavier line to emphasise something; use size or material instead.

## Components

### Buttons (Plaques)
Character: a dark stand sign with one cut dash, the only call to action on its wall.
- **Shape:** square (0px).
- **Dark plaque:** ink slab, lit-gold uppercase display lettering at 22px, padding 17px 18px, a 22px by 2px dash after the label in the text colour.
- **Hover:** background goes to bezel black, the dash extends to 34px over 200ms with `cubic-bezier(0.16, 1, 0.3, 1)`; colours change over 160ms ease-out.
- **Gold plaque:** grained gold slab with ink lettering, sentence case; hover lights to lit gold. Used on a black wall, where the dark plaque would disappear.
- **Focus:** 3px lit-gold outline offset 3px; ink outline on gold walls.

### Navigation (Fascia)
- **Fascia:** 112px black board, three columns: emblem left (58px), wordmark image centred (76px tall), nav right; a 6px black board edge below.
- **Links:** cream Archivo 600 15px, 2px transparent underline; hover turns text and underline lit gold over 160ms.
- **Phones:** single centred column, emblem hidden, wordmark at min(72vw, 360px).

### Monitor
A flush black bezel (padding clamp(6px, 0.7vw, 10px)) around a 2:1 film, with the monitor drop. A "Full screen" text button (13px, cream on 72% black) sits bottom right, revealed on hover or focus and always visible on touch. Films play only while in view; with reduced motion they show controls and do not autoplay.

### Concept Reel (signature)
The engine wall's list of concept lines beside one monitor. Lines are uppercase subtitle type in unlit gold between 1px seam rules; hover lights them, the playing line turns cream and shows its sentence (fades up 6px in 320ms). The monitor wipes in from the top when its film changes (360ms), and a 4px seam-coloured track beneath fills with gold as the film plays, advancing to the next concept by itself.

### System Diagram (signature)
Node names in subtitle type with a body sentence under each; the engine is an ink block with lit-gold lettering; nodes are joined by 1px ink connectors drawn at seam weight. On phones it collapses to one vertical 1px line with a short tick per node.

## Do's and Don'ts

### Do:
- **Do** build every section as a full-width gold or black wall on the panel grid, with the seams visible.
- **Do** span whole panels and recompose 6, 3, 1 at 1200px and 900px.
- **Do** set headings as heavy uppercase Big Shoulders Display: ink on gold, gold on black.
- **Do** keep sentences in Archivo at 16 to 22px and under 34ch beside a monitor.
- **Do** show product films in a flush black bezel with the monitor drop.
- **Do** keep one plaque per wall; dark on gold, gold on black.
- **Do** animate state changes as short ease-out snaps (160 to 360ms) and disable them under reduced motion.

### Don't:
- **Don't** round any corner.
- **Don't** put content in cards, outlined boxes or tinted panels; the wall and its seams are the container.
- **Don't** add icons or glyphs; the plaque's dash is a drawn line.
- **Don't** cast a shadow from anything but a monitor.
- **Don't** draw content lines heavier than 1px; heavy black rules are only the board edges.
- **Don't** reveal content on scroll or float elements in.
- **Don't** use unlit gold for sentences or small text; it is for display-size inactive states only.

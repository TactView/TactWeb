# Product

<!-- impeccable:product-schema 1 -->

Written without an interview: the owner could not be asked, so every fact below is taken from his written brief for the home-page redesign and from the product's own guide. Facts marked (inferred) are my reading of that brief and want his confirmation.

## Platform

web

## Users

Potential customers and integration partners evaluating a mission engine for unmanned teams: defence buyers, programme people and the engineers of vehicle makers or software houses who would connect to it. The same films are shown on a screen at an expo stand, where people glance from a distance and stop for a few seconds (inferred: the page must read from across a room as well as up close).

## Product Purpose

A mission engine for mixed teams of autonomous ground vehicles, drones and soldiers. An operator says what is wanted (move there, search this area, track that contact, resupply these points); the engine works out which vehicle does what and by which route, sends each vehicle its work, and keeps the plan current as reports come in. It does not drive anything: each vehicle's own software drives or flies.

The website's job is to demonstrate what the engine does, with the operator interface as the picture of the product, and to give enough about the interface, the simulator and the integration package that a partner knows how the parts fit.

## Positioning

The engine plans for the whole team and keeps planning: it replans as the situation changes, keeps working on a vehicle that has lost its radio link, and stops to ask the operator when work cannot go on as planned rather than acting by itself. Every plan is judged by a planning profile the operator chooses.

## Operating Context

An operator at a station with a map-centred screen; vehicles in the field on contested ground with poor communications; several stations may work at once and agree again when back in contact. A simulated world built from real geodata of a region (Tartu) is where the engine is developed and evaluated.

## Capabilities and Constraints

- Mission kinds an operator asks for: a move (one or several vehicles, in a column, spread around a target, or arriving together), a search of an area or along a lap, a track of a contact or a friendly vehicle, a resupply over several trips.
- Planning profile chosen by the operator, with optional limits on enemy distance and time out of radio range.
- Replans when the cost of driving changes; a plan that still holds is kept unless a new one is clearly better.
- A vehicle may carry its own engine and keep working through a lost link; stations catch up when the link returns.
- The engine proposes and the operator decides: when work cannot be completed it holds the vehicle, works out a remedy and asks.
- The engine never assumes it knows the world exactly; a contact is a sensor report until the operator judges it.
- Integration: a vehicle connects over a small vehicle contract; enemy reports from other systems enter as a feed; customer software uses the API.
- Parts: the engine, the operator interface, the simulator, the integration package. The public page names no product names for these parts (owner's instruction).

## Brand Commitments

- Name: TactView. Gold emblem (`public/logo_transparent.png`) and textured gold wordmark (`public/tactview.png`); gold on near-black is the incumbent identity.
- Voice: plain statements of what the system does; few words. No inflated claims ("cutting-edge", "tactical superiority").
- Concepts, not implementation: no protocol names, profile names or option lists on the public page.
- The operator interface is the lead image of the product; the simulator is mentioned as one part and never leads.
- Showing the Tartu region and enemy operations is acceptable.

## Evidence on Hand

- Four screen recordings in `public/assets/` (stand-ins, to be replaced by new films of the current operator interface): `main.mp4`, `execute.mp4`, `integrate.mp4` (operator interface), `sim.mp4` (old simulator, not to lead).
- Contact address: the one in `src/App.tsx`.
- No customers, logos, testimonials, benchmarks, prices or deployment claims exist. None may be invented.

## Product Principles

1. Show the product working; the operator's screen is the proof.
2. Say what it does in a sentence; leave mechanism to the documentation.
3. The operator stays in charge: the engine proposes, the operator decides.
4. Built for poor communications and an uncertain picture of the world.

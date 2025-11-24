# Motion Design Blueprint

## Core Principles
1. **Levitation** — notes never sit flat; they float with micro bobbing.
2. **Inertia** — drag interactions ease-out with subtle overshoot.
3. **Light Fidelity** — motion adjusts drop shadows to mimic single light source.
4. **Parallax Layers** — background grain, mid-layer notes, and foreground CTAs move at different ratios (0.1 / 0.3 / 0.6).

## Interaction Recipes
- **Hover:**
  ```js
  whileHover={{ y: -4, rotate: 0.8, boxShadow: '0 25px 45px rgba(0,0,0,0.45)' }}
  ```
- **Press:**
  ```js
  whileTap={{ scale: 0.98, rotate: 0 }}
  ```
- **Drag:** frictionless grid with `dragElastic={0.08}`, snap toggled via Zustand store.
- **Magnetic Buttons:** cursor proximity increases scale to 1.08 before hover start.
- **Pinned Float:** pinned notes animate between y: [0, -6, 0] with 8s duration.

## Sequence Flow
1. Landing hero fades in (400ms) then notes stagger (delay 0.2s). 
2. Scroll triggers apply `motion.div` with `whileInView` to sections for parallax shift.
3. Workspace loads skeleton cards, then notes animate from blur 20px to crisp.

# Skeuomorphic Design Spec

## Color System
- **Obsidian Black (#050505):** Base canvas
- **Porcelain White (#f8f8f6):** Text + highlights
- **Platinum Mist (#e5e5e1):** Panels
- **Shadow Graphite (#1c1c1c):** Depth edges
- **Accents:** #fef3c7, #f9fafb for sticky surfaces

## Typography
- **Display:** Playfair Display — embossed hero copy
- **Body:** Manrope — geometric sans, 400/500 weights

## Textures & Depth
- Fine-grain noise overlay layer (`paper-texture` utility)
- Dual shadows: `shadow-lux-soft` for ambient, `shadow-lux-hard` for pinned notes
- Inner shadow combo (`lux-emboss`) on panels

## Motion Language
- Hover levitation: translateY -4px, scale 1.02, shadow intensity +15%
- Drag inertia: Framer Motion `dragMomentum=false`, custom spring { stiffness: 200, damping: 25 }
- Parallax: cursor-based offset up to 30px
- Magnetic CTA: scale 1.05 on hover + subtle rotation

## Sticky Note States
| State | Treatment |
| --- | --- |
| Default | Matte paper, 95% opacity, soft grain |
| Hover | Tilt ±2°, gradient highlight, drop shadow expand |
| Drag | Cursor becomes grab, transforms follow pointer, pinned indicator glows |
| Pinned | Elevated shadow + floating animation |
| Archived | Desaturated, blur overlay 1px |
| Deleted | Moves to recycle bin stack with torn edge mask |

## Layout
- Infinite canvas uses parallax background + glassmorphic panels.
- Folders page mimics cabinet drawers (3D cards with bevels).
- Settings uses frosted cards with toggles styled as engraved pill switches.

# DESIGN SYSTEM — ADITYA — ORCHESTRATES

## 1. Visual Philosophy
A synthesis of pure-black monumental hardware photography (inspired by the attached obsidian gimbal rings, volumetric rim-lit arc, and architectural maquettes) with calm Swiss editorial hierarchy.

## 2. Color Tokens
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--void` | `#000000` | Hero background, pure canvas depth |
| `--obsidian` | `#060608` | Primary alternating section backdrop |
| `--charcoal` | `#0c0c10` | Elevated editorial surface / image mat |
| `--graphite` | `#15151a` | Active panel surface, subtle hover state |
| `--hairline` | `rgba(255,255,255,0.08)` | Architectural divider rules |
| `--hairline-strong` | `rgba(255,255,255,0.20)` | Active borders, focus guides |
| `--ash` | `#5a5e68` | Subtle micro-indices, inactive rail ticks |
| `--titanium` | `#8f949f` | Secondary metadata, labels |
| `--silver` | `#cacdd4` | Body prose, technical copy |
| `--platinum` | `#f3f4f6` | Display typography, active state |
| `--rim` | `#dbe3ee` | Cool specular light highlight (subtle) |

## 3. Typography Scale
- **Display Hero**: `Space Grotesk`, weight 500, tracking `-0.04em`, leading `0.94`, `clamp(3.2rem, 8.8vw, 8.6rem)`
- **Editorial Serif Accent**: `Instrument Serif`, italic, used sparingly on single evocative words inside headlines (*autonomous*, *engineering*, *ambitious*)
- **Section Heading**: `Space Grotesk`, weight 400–500, tracking `-0.03em`, leading `1.04`, `clamp(2.2rem, 5vw, 4.4rem)`
- **Body**: `Inter`, weight 400, leading `1.68`, `15px–17px`, max measure `60ch`
- **Index / Technical Meta**: `JetBrains Mono`, `10px–11px`, uppercase, tracking `0.16em–0.22em`

## 4. Layout & Rhythm
- Outer horizontal padding: `clamp(1.25rem, 4vw, 4rem)`
- Max editorial container: `1440px`
- Section vertical breathing room: `clamp(5.5rem, 11vw, 10rem)`
- Hairline horizontal rules separate major architectural chapters instead of heavy card boxes.
- Radii: sharp `0px–2px` on structural frames and media plates; full `9999px` only on circular progress rings, orbital nodes, and minimal status dots.

## 5. Forbidden Patterns
- Zero purple/blue neon AI gradients.
- Zero emoji anywhere in UI or metadata.
- Zero rounded-xl SaaS card grids.
- Zero skill percentages or progress bars.
- Zero fake terminal filler text.

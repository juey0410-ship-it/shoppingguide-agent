# AgentOS Design System

## Intent

AgentOS is an enterprise AI operations workspace, not a marketing site. The interface must read as a coherent product in which three phases share navigation, typography, state language, and surfaces while each phase uses the layout appropriate to its job.

## Visual Direction

- Warm-white and low-saturation neutrals keep dense business information readable.
- A charcoal rail anchors navigation; slim dividers and restrained surface contrast carry hierarchy.
- Blue-purple identifies Agent activity, selection, and system capability.
- Teal carries successful task completion; amber carries simulated or caution states; red is reserved for failed assertions and risks.
- CSS-rendered laptop thumbnails keep the demo deterministic and avoid unreliable remote imagery.

## Tokens

| Token | Value | Use |
|---|---|---|
| Paper | `#f7f5ef` | App background |
| Surface | `#fcfbf7` | Panels and work areas |
| Ink | `#222331` | Primary text and primary buttons |
| Muted text | `#6f6e76` | Secondary copy |
| Line | `#e4dfd5` | Dividers and component borders |
| Violet | `#5b4dcc` | Active navigation, Agent capability, primary emphasis |
| Blue | `#3174bd` | Business API and evidence context |
| Teal | `#147b74` | Successful completion and document retrieval |
| Warning | `#98651b` | Simulated, pending, and caution states |
| Danger | `#ad443e` | Failed assertions and risk states |

## Type

Use the native Chinese/Apple system sans stack for product UI clarity. Headings use 19–42 px depending on surface, body copy uses 10–13 px, and tabular metrics use tabular numerals. Labels remain sentence case except compact table headings.

## Composition

- Shared 224 px charcoal rail on desktop, compact top navigation on small screens.
- Page headers use breadcrumb, task title, status, and reset action.
- Dense work areas use 12–14 px radii, one border or one shadow per surface, and 8–12 px internal rhythm.
- Stage 1 uses conversation + business context; stage 2 uses structured workbench + insight rail; stage 3 uses metrics + investigation + analysis.

## Motion

Only local feedback and a short initial reveal are used. Controls transition in 150–250 ms. Reduced-motion preferences disable entrance and pulse behavior.

## State and Honesty

Selection always has text and icon reinforcement in addition to color. Every simulated metric or execution result is labeled. Approval, order creation, monitoring, notification, and optimization effects remain visibly local and non-production.

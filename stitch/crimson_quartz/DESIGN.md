# Design System Specification: Editorial Hospitality

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Concierge."** 

Unlike generic hospitality interfaces that rely on rigid grids and heavy borders, this system treats the UI as a high-end editorial spread. It prioritizes breathing room, intentional asymmetry, and a "tonal-first" approach to hierarchy. By leveraging the energetic ATEC Pink against a sophisticated gray palette, we create an experience that feels efficient yet bespoke—moving away from "utility software" toward a premium service touchpoint.

### Design Principles
*   **Layered Sophistication:** We use depth and surface shifts rather than lines to organize information.
*   **Editorial Scale:** Dramatic contrast between large display type and functional utility labels creates a clear narrative path for the user.
*   **Intentional Asymmetry:** Elements are anchored by generous whitespace, allowing the brand color to act as a focused beacon for interaction.

---

## 2. Color Strategy
Our palette is rooted in the ATEC brand identity, expanded into a functional Material-based ecosystem to handle complex states.

### Core Palette
*   **Primary (`#AA003E` / `#D70051`):** The brand's signature pulse. Use `primary` for high-action items and `primary_container` for secondary emphasis.
*   **Secondary (`#546069`):** Derived from PANTONE 431C, providing professional grounding.
*   **Tertiary (`#00613D`):** Reserved for "Ready" status and success states, providing a sophisticated organic contrast to the pink.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning or containment. 
Boundaries must be defined solely through:
1.  **Background Shifts:** Placing a `surface_container_low` card on a `surface` background.
2.  **Tonal Transitions:** Using different tiers of the `surface_container` scale to create logical groupings.

### The "Glass & Gradient" Rule
To elevate the experience from flat to premium:
*   **Signature Textures:** Main CTAs should utilize a subtle linear gradient from `primary` to `primary_container` (top-to-bottom) to add physical "soul."
*   **Glassmorphism:** For floating overlays (like cart summaries or navigation bars), use `surface_container_lowest` at 85% opacity with a `20px` backdrop-blur.

---

## 3. Typography
We utilize a dual-font strategy to balance editorial flair with high-speed legibility.

*   **Display & Headlines (Manrope):** A sophisticated, geometric sans-serif used for headers. Its wide apertures feel modern and welcoming.
*   **Body & Labels (Inter):** A workhorse for utility. High x-height ensures readability for menu items and order statuses.

| Level | Token | Font | Size | Weight |
| :--- | :--- | :--- | :--- | :--- |
| Display | `display-lg` | Manrope | 3.5rem | Bold |
| Headline | `headline-md` | Manrope | 1.75rem | Medium |
| Title | `title-lg` | Inter | 1.375rem | Semi-Bold |
| Body | `body-lg` | Inter | 1.0rem | Regular |
| Label | `label-md` | Inter | 0.75rem | Medium |

---

## 4. Elevation & Depth
In this system, depth is a functional tool, not a decoration.

### The Layering Principle
Achieve hierarchy by stacking surface tiers. A typical screen layout should follow this logic:
1.  **Base:** `surface` (#FFF8F7)
2.  **Content Zones:** `surface_container_low`
3.  **Active Cards:** `surface_container_lowest` (White)

### Ambient Shadows
When an element must float (e.g., a "Check Out" button), use **Ambient Shadows**.
*   **Blur:** 24px to 32px.
*   **Opacity:** 4% - 8%.
*   **Color:** Tinted with `on_surface` (a deep, warm plum) rather than pure black. This mimics natural light through glass.

### The "Ghost Border" Fallback
If accessibility requirements demand a container edge, use a **Ghost Border**:
*   **Stroke:** 1px
*   **Color:** `outline_variant` at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** `primary` background with `on_primary` text. `md` (0.75rem) roundedness.
*   **Secondary:** `secondary_container` background with `on_secondary_container` text. No border.
*   **Tertiary:** Transparent background, `primary` text, underlined only on hover.

### Status Indicators (Chips)
Status is communicated through soft, tonal backgrounds rather than harsh "stoplight" colors.
*   **Pending (Yellow):** `surface_container_high` with a gold accent.
*   **Preparing (Blue):** `secondary_fixed` background.
*   **Ready (Green):** `tertiary_fixed` background with `on_tertiary_fixed_variant` text.
*   **Cancelled (Red):** `error_container` background.

### Input Fields
*   **Style:** Minimalist. No bottom line or box. Use `surface_container` as the fill.
*   **Interaction:** On focus, the background shifts to `surface_container_high` with a 2px `primary` indicator on the left edge only.

### Product Cards
*   **Structure:** No divider lines. Separate the product image from the text using `6` (1.5rem) of vertical whitespace from the Spacing Scale.
*   **Interactive State:** Upon hover, apply a `surface_container_highest` background shift and an Ambient Shadow.

---

## 6. Do's and Don'ts

### Do
*   **Do** use `20` (5rem) or `24` (6rem) spacing for top-level margins to create an editorial feel.
*   **Do** use Glassmorphism for the mobile navigation bar to allow food imagery to bleed through the background.
*   **Do** ensure all "Ready" states use the `tertiary` green for high-contrast accessibility against the white background.

### Don'ts
*   **Don't** use 100% black for text. Always use `on_surface` (#281719) to maintain a soft, premium warmth.
*   **Don't** use "Drop Shadows" that are tight and dark. They look like legacy software.
*   **Don't** use divider lines to separate list items. Use a `1px` shift in background color or `2` (0.5rem) of whitespace.
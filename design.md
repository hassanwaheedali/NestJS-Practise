# PrintBase Design System
## Neo-Brutalist Aesthetic

This document serves as the master reference for AI to keep design consistent across the whole site. 
It follows the "ui-ux-pro-max" guidelines for a bold, neo-brutalist 3D printing community platform.

### Core Philosophy
- Bold, energetic, playful, block layout, geometric shapes, high color contrast, modern.
- Conversion-driven, highlighting community value and premium features.

### Colors
- **Primary / Background**: `#FFFFFF` (White)
- **Primary Dark**: `#000000` (Black)
- **Accent (CTA / Shadows)**: `#D4AF37` (Gold)
- **Text**: `#000000` on light backgrounds, `#FFFFFF` on dark backgrounds.

### Typography
- **Fonts**: `Geist` and `Geist_Mono` (or `Inter`).
- **Headings**: Uppercase, `font-black` (extrabold/black), tracking wide (`tracking-widest` or `tracking-tight` for massive headings).
- **Body**: `font-medium` or `font-bold`, leading relaxed.

### Borders & Shadows
This is the core of the neo-brutalist aesthetic. Every interactive or distinct structural element should have thick borders and hard box-shadows.

- **Borders**: 
  - Standard blocks: `border-2 border-black` or `border-4 border-black`.
  - Sections: separated by `border-b-2 border-black` or `border-b-4 border-black`.
- **Shadows (Hard drops)**:
  - Small elements (buttons, icons): `shadow-[4px_4px_0_0_#000]` or `shadow-[4px_4px_0_0_#D4AF37]`
  - Medium elements (cards): `shadow-[8px_8px_0_0_#000]` or `shadow-[12px_12px_0_0_#000]`
  - Large elements (hero images): `shadow-[16px_16px_0_0_#000]`
- **Hover States**:
  - Elements translate up and left while the shadow shrinks, simulating a physical button press.
  - Tailwind: `transition-transform hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0_0_#000]`
  - For larger elements, `-translate-y-2 translate-x-2` with `hover:shadow-[0px_0px_0_0_#000]`.

### UI Components
- **Icons**: SVG icons (Lucide or custom). Enclosed in square boxes with borders and hard shadows.
- **Buttons**:
  - Primary: Black background, white text, gold shadow.
  - Secondary: White background, black text, black shadow.
  - Accent: Gold background, black text, black shadow.
- **Cards**: White or Gold background, `border-4 border-black`, hard shadows, large internal padding (`p-8`).

### Navigation Links
- Hover effect with an animated underline pseudo-element.
- Example: `relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-black hover:after:w-full after:transition-all`.

### Anti-Patterns (AVOID)
- Soft blur shadows (e.g., standard `shadow-md` or `shadow-lg`).
- Light gray borders.
- Emojis as icons.
- Subdued typography (always use high contrast black/white/gold).
- Lack of hover feedback or using scale transforms that cause layout shifts.

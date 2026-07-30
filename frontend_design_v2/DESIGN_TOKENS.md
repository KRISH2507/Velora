# Frontend Design Tokens (Extracted from Velora Frontend Export)

## Color Palette

### Primary Colors
- **Background Primary**: `#121212` (Dark charcoal)
- **Gold/Accent**: `#C4A47C` (Warm gold)
- **Gold Light**: Referenced as `gold-light` (not defined as hex literal)

### Text Colors  
- **Cream**: Referenced as `cream` (not defined as hex literal)
- **Cream Dim**: Referenced as `cream-dim` (not defined as hex literal)
- **Muted**: Referenced as `muted` (not defined as hex literal)

### Semantic Colors
- **Background**: Referenced as `background` (not defined as hex literal)
- **Surface**: Referenced as `surface` (not defined as hex literal)
- **Surface Hover**: Referenced as `surface-hover` (not defined as hex literal)
- **Border**: Referenced as `border` (not defined as hex literal)
- **Foreground**: Referenced as `foreground` (not defined as hex literal)

### Status Colors
- **Success**: Referenced as `success` (not defined as hex literal)
- **Danger**: Referenced as `danger` (not defined as hex literal)
- **Gold**: Referenced as `gold` (not defined as hex literal)

### Additional Colors
- **Purple**: `#purple-500` (used for SEATED status)
- **Red**: `#red-500`, `#red-400` (used for delete actions)
- **Black**: `#383838`, `#1a1a1a`, `black` (various shades)
- **White**: `#ccc` (light gray used as white)

## Typography

### Font Families
- **Serif**: `font-serif` (used for headers and brand names)
- **Sans**: `font-sans` (default body text)

### Font Weights
- **Light**: `font-light`
- **Medium**: `font-medium`
- **Semibold**: `font-semibold`

### Font Sizes
- **3xl**: `text-3xl` (Page headers)
- **4xl**: `text-4xl` (Main headings)
- **5xl**: `text-5xl` (Brand name)
- **lg**: `text-lg` (Subheadings)
- **sm**: `text-sm` (Body text)
- **xs**: `text-xs` (Footer/helper text)
- **10px**: `text-[10px]` (Table headers)
- **11px**: `text-[11px]` (Labels)
- **32px**: `text-[32px]` (Section headers)
- **9px**: `text-[9px]` (Micro text)

### Letter Spacing
- **Wide**: `tracking-wide`
- **Wider**: `tracking-wider`
- **0.1em**: `tracking-[0.1em]`
- **0.2em**: `tracking-[0.2em]`
- **0.3em**: `tracking-[0.3em]`

### Line Height
- **None**: `leading-none`
- **Tight**: `leading-tight`
- **8**: `leading-8`
- **10**: `leading-10`

## Spacing

### Padding
- **p-1**: `4px`
- **p-2**: `8px`
- **p-4**: `16px`
- **p-6**: `24px`
- **p-8**: `32px`
- **p-12**: `48px`
- **py-2**: Vertical `8px`
- **py-3**: Vertical `12px`
- **py-4**: Vertical `16px`
- **py-6**: Vertical `24px`
- **py-32**: Vertical `128px`
- **px-0**: Horizontal `0px`
- **px-3**: Horizontal `12px`
- **px-4**: Horizontal `16px`
- **px-5**: Horizontal `20px`
- **px-6**: Horizontal `24px`
- **px-16**: Horizontal `64px`
- **px-2.5**: Horizontal `10px`

### Margins
- **m-0**: `0px`
- **mb-1**: `4px`
- **mb-2**: `8px`
- **mb-3**: `12px`
- **mb-6**: `24px`
- **mb-12**: `48px`
- **mt-1**: `4px`
- **mt-12**: `48px`

### Gaps
- **gap-2**: `8px`
- **gap-3**: `12px`
- **gap-4**: `16px`
- **gap-6**: `24px`

## Border Radius

### Named Radii
- **rounded**: `0.25rem` (4px)
- **rounded-lg**: `0.5rem` (8px)
- **rounded-full**: `9999px`
- **rounded-none**: `0px`

## Border Widths
- **border**: `1px`
- **border-2**: `2px`
- **border-b**: Bottom `1px`
- **border-t**: Top `1px`
- **border-x**: Left/Right `1px`

## Opacity/Alpha
- **/10**: `10%` opacity
- **/20**: `20%` opacity
- **/30**: `30%` opacity
- **/40**: `40%` opacity
- **/50**: `50%` opacity
- **/60**: `60%` opacity

## Sizing

### Icons
- **w-3.5 h-3.5**: `14px` (small icons)
- **w-4 h-4**: `16px` (standard icons)
- **w-6 h-6**: `24px` (medium icons)
- **w-16 h-16**: `64px` (large icons)

### Dot/Badge
- **w-1.5 h-1.5**: `6px` (notification dots)

### Containers
- **max-w-xs**: `20rem` (320px)
- **max-w-md**: `28rem` (448px)
- **max-w-3xl**: `48rem` (768px)
- **max-w-sm**: `24rem` (384px)
- **w-80**: `20rem` (320px)
- **w-96**: `24rem` (384px)
- **min-w-[150px]**: `150px`

## Animations

### Animation Classes
- **animate-in**: Fade in animation
- **animate-pulse**: Pulsing animation
- **animate-spin**: Spinning animation
- **fade-in**: Opacity transition
- **slide-in-from-bottom-4**: Slide up animation
- **slide-in-from-bottom-5**: Slide up animation (larger)

### Transitions
- **transition-colors**: Color property transitions
- **transition-all**: All property transitions
- **duration-300**: `300ms`
- **duration-700**: `700ms`
- **duration-1200**: `1200ms`
- **ease-out**: Ease-out timing function

## Z-Index Layers
- **z-10**: `10`
- **z-20**: `20`
- **z-50**: `50`

## Backdrop Effects
- **backdrop-blur-sm**: Small blur effect

## Notes

1. **Semantic Token System**: The codebase uses Tailwind's semantic color tokens (e.g., `text-cream`, `bg-surface`, `border-border`) rather than hex literals throughout most components. These tokens are NOT defined in the extracted files - they're likely defined in a missing `tailwind.config.ts` or CSS variables file.

2. **Direct Hex Usage**: Only two colors are consistently used as hex literals:
   - `#121212` (dark background)
   - `#C4A47C` (gold accent)

3. **Missing Configuration**: The frontend export is INCOMPLETE. There is no `tailwind.config.ts`, no `globals.css` with CSS variable definitions, and no design token centralization file.

4. **Typography System**: The design uses a luxury restaurant aesthetic with:
   - Serif fonts for headings and branding
   - Light font weights throughout
   - Wide letter spacing for uppercase labels
   - Micro text sizes (9px-11px) for meta information

5. **Component Library**: Uses Radix UI primitives with custom styling (not shadcn/ui style)

## Extraction Limitations

This document represents ONLY the design tokens found in the TSX component files. The actual design system configuration (Tailwind config, CSS variables, theme definitions) was NOT present in the exported frontend folder and could not be documented.

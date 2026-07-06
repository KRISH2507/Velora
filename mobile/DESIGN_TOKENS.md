# DESIGN TOKENS
# Single source of truth for Velora mobile app design
# Extracted from React + Vite + Tailwind + shadcn/ui source

---

## COLORS

### Theme Colors (Light Mode - from theme.css)
| Token | Value | Usage |
|-------|-------|-------|
| background | #0d0b08 | Main background |
| foreground | #f0e8d8 | Main text color |
| card | rgba(255, 248, 235, 0.07) | Card background |
| card-foreground | #f0e8d8 | Card text |
| popover | #1a1710 | Popover background |
| popover-foreground | #f0e8d8 | Popover text |
| primary | #c9a96e | Primary accent (gold) |
| primary-foreground | #0d0b08 | Text on primary |
| secondary | rgba(201, 169, 110, 0.12) | Secondary background |
| secondary-foreground | #c9a96e | Text on secondary |
| muted | rgba(255, 248, 235, 0.06) | Muted background |
| muted-foreground | rgba(240, 232, 216, 0.45) | Muted text |
| accent | #c9a96e | Accent color |
| accent-foreground | #0d0b08 | Text on accent |
| destructive | #9b3b3b | Error/danger |
| destructive-foreground | #f0e8d8 | Text on destructive |
| border | rgba(201, 169, 110, 0.18) | Border color |
| input | rgba(255, 248, 235, 0.06) | Input background |
| input-background | rgba(255, 248, 235, 0.06) | Input field background |
| switch-background | rgba(255, 248, 235, 0.2) | Switch/toggle background |
| ring | rgba(201, 169, 110, 0.4) | Focus ring |

### Additional Theme Constants (from theme.ts)
| Token | Value | Usage |
|-------|-------|-------|
| GOLD | #c9a96e | Primary gold accent |
| GOLD_LIGHT | rgba(201, 169, 110, 0.13) | Light gold background |
| GOLD_BORDER | rgba(201, 169, 110, 0.22) | Gold border |
| SURFACE | rgba(255, 248, 230, 0.055) | Surface background |
| DIM | rgba(240, 232, 216, 0.42) | Dimmed text |
| BG | #0d0b08 | Background color |

### Status Colors (from pages)
| Token | Value | Usage |
|-------|-------|-------|
| success-green | #74c474 | Open status |
| success-green-bg | rgba(74, 180, 74, 0.2) | Open status background |
| success-green-border | rgba(74, 180, 74, 0.3) | Open status border |
| error-red | #c97070 | Closed/error status |
| error-red-bg | rgba(155, 59, 59, 0.2) | Closed status background |
| error-red-border | rgba(155, 59, 59, 0.3) | Closed status border |
| location-blue | #4a9eff | User location pin |
| location-blue-border | rgba(74, 158, 255, 0.4) | Location pin border |

### Gradient Colors
| Token | Value | Usage |
|-------|-------|-------|
| gold-gradient | linear-gradient(135deg, #c9a96e, #b8924f) | Primary button gradient |
| gold-gradient-horizontal | linear-gradient(90deg, #c9a96e, #e8c98a) | Progress bar gradient |
| hero-overlay | linear-gradient(180deg, rgba(13,11,8,0) 30%, rgba(13,11,8,0.85) 100%) | Hero image overlay |
| card-overlay | linear-gradient(90deg, rgba(13,11,8,0.9) 40%, transparent) | Card image overlay |
| card-overlay-light | linear-gradient(90deg, rgba(13,11,8,0.85) 35%, transparent) | Light card overlay |
| card-overlay-medium | linear-gradient(90deg, rgba(13,11,8,0.85) 40%, transparent) | Medium card overlay |

---

## FONTS

### Font Families
| Token | Value | Usage |
|-------|-------|-------|
| serif | 'Playfair Display', serif | Headings, elegant text |
| sans | 'DM Sans', sans-serif | Body text, labels |
| mono | 'DM Mono', monospace | Small labels, metadata, buttons |

### Font Sizes (from theme.css base styles)
| Token | Value (px) | Line-height | Weight | Usage |
|-------|------------|-------------|--------|-------|
| text-2xl | 24 | 36 (1.5) | 500 | h1 headings |
| text-xl | 20 | 30 (1.5) | 500 | h2 headings |
| text-lg | 18 | 27 (1.5) | 500 | h3 headings |
| text-base | 16 | 24 (1.5) | 500 | h4, labels, buttons |
| text-sm | 14 | - | 400/500 | Body text, subtitles |
| text-xs | 12 | - | 300/400 | Captions, metadata |

### Font Weights
| Token | Value | Usage |
|-------|-------|-------|
| font-weight-normal | 300 | Body text, inputs (light mode) |
| font-weight-normal-dark | 400 | Body text, inputs (dark mode) |
| font-weight-medium | 500 | Headings, labels, buttons |

### Letter Spacing (from inline styles)
| Token | Value | Usage |
|-------|-------|-------|
| tracking-widest | 0.2em | Logo "VELORA" |
| tracking-wide | 0.14em | Greeting labels |
| tracking-wider | 0.13em | Section headers |
| tracking-wide | 0.12em | GoldPill, buttons |
| tracking-wide | 0.1em | Small labels, links |
| tracking-wide | 0.08em | Tabs, pills, metadata |
| tracking-normal | 0.06em | Very small metadata |
| tracking-tight | 0.05em | Time buttons |

---

## SPACING

### Tailwind Spacing Scale (to px)
| Tailwind | Px Value | Usage |
|---------|----------|-------|
| p-0 | 0px | No padding |
| p-0.5 | 2px | Tiny padding |
| p-1 | 4px | Extra small padding |
| p-1.5 | 6px | Small padding |
| p-2 | 8px | Small padding |
| p-3 | 12px | Medium padding |
| p-4 | 16px | Standard padding |
| p-5 | 20px | Large padding |
| p-6 | 24px | Extra large padding |
| p-10 | 40px | Very large padding |

### Gap Values
| Tailwind | Px Value | Usage |
|---------|----------|-------|
| gap-0.5 | 2px | Tiny gap |
| gap-1 | 4px | Extra small gap |
| gap-1.5 | 6px | Small gap |
| gap-2 | 8px | Standard gap |
| gap-3 | 12px | Medium gap |
| gap-4 | 16px | Large gap |
| gap-5 | 20px | Extra large gap |

### Margin Values
| Tailwind | Px Value | Usage |
|---------|----------|-------|
| mt-0.5 | 2px | Tiny top margin |
| mt-1 | 4px | Extra small top margin |
| mt-2 | 8px | Small top margin |
| mt-3 | 12px | Medium top margin |
| mt-4 | 16px | Large top margin |
| mt-5 | 20px | Extra large top margin |
| mb-1 | 4px | Extra small bottom margin |
| mb-2 | 8px | Small bottom margin |
| mb-3 | 12px | Medium bottom margin |
| mb-4 | 16px | Large bottom margin |
| pb-1 | 4px | Extra small bottom padding |
| pb-2 | 8px | Small bottom padding |
| pb-4 | 16px | Large bottom padding |
| pt-0.5 | 2px | Tiny top padding |
| pt-5 | 20px | Extra large top padding |

---

## BORDER RADIUS

### Radius Values (from theme.css)
| Token | Value (px) | Usage |
|-------|------------|-------|
| radius-sm | calc(1rem - 4px) = 12px | Small rounded corners |
| radius-md | calc(1rem - 2px) = 14px | Medium rounded corners |
| radius-lg | 1rem = 16px | Standard rounded corners (cards) |
| radius-xl | calc(1rem + 4px) = 20px | Large rounded corners |
| rounded-full | 9999px | Fully rounded (circles, pills) |

### Specific Component Radii
| Component | Radius (px) | Usage |
|-----------|-------------|-------|
| rounded-xl | 12px | Small cards, buttons |
| rounded-2xl | 16px | Standard cards |
| rounded-3xl | 24px | Hero images, large containers |
| rounded-lg | 8px | Small elements |
| rounded-full | 9999px | Pills, avatars, circular buttons |

---

## SHADOWS / ELEVATION

### Glass Card Shadow (from theme.ts)
| Token | Value | Usage |
|-------|-------|-------|
| glass-shadow | 0 0 0 1px rgba(255,248,230,0.04) inset, 0 8px 32px rgba(0,0,0,0.4) | Standard glass card |
| glass-glow-shadow | 0 0 0 1px rgba(201,169,110,0.08) inset, 0 8px 48px rgba(0,0,0,0.45), 0 0 60px rgba(201,169,110,0.06) | Glowing glass card |

### Button Shadow
| Token | Value | Usage |
|-------|-------|-------|
| button-shadow | 0 8px 32px rgba(201,169,110,0.25) | Primary CTA button |

### Location Pin Shadow
| Token | Value | Usage |
|-------|-------|-------|
| location-shadow | 0 0 12px rgba(74,158,255,0.5) | User location pin |

### Drop Shadow (for map pins)
| Token | Value | Usage |
|-------|-------|-------|
| drop-shadow-gold | drop-shadow(0 0 8px rgba(201,169,110,0.6)) | Selected map pin |

---

## BACKDROP FILTER

### Glass Effect
| Token | Value | Usage |
|-------|-------|-------|
| glass-blur | blur(24px) saturate(140%) | Glass card backdrop |
| top-bar-blur | blur(20px) | Top navigation bar |

---

## ICON SIZES

| Size (px) | Usage |
|-----------|-------|
| 9 | GoldPill icons, small indicators |
| 10 | Very small icons (chevrons, stars in reviews) |
| 11 | Small icons (calendar, star in profile) |
| 12 | Standard small icons (flame, leaf, wine) |
| 13 | Medium icons (map pin in list) |
| 14 | Standard icons (chevron right, settings) |
| 15 | Notification bell |
| 18 | Nav tab icons |
| 20 | Utensils icon in reservation card |
| 28 | User avatar icon |
| 32 | Empty state icon |

---

## STROKE WIDTHS

| Value | Usage |
|-------|-------|
| 1.0 | Default stroke |
| 1.2 | User avatar icon |
| 1.4 | Nav icons (active), utensils, map pin |
| 1.8 | Nav icons (active) |

---

## COMPONENT STRUCTURE

### App Root (Root.tsx)
```
Root
├── Background halos (fixed, z-0)
├── Top bar (sticky, z-40)
│   ├── Logo "VELORA" (serif, tracking-wide)
│   └── Notification bell button
├── Page content (relative, z-10, px-4 pt-5 pb-2)
│   └── <Outlet /> (renders page content)
└── Bottom nav (fixed, z-50)
    └── GlassCard
        └── Nav tabs (5 items: Home, Menu, Reserve, Saved, Profile)
```

### Pages

#### HomePage.tsx
```
HomePage (flex flex-col gap-5)
├── Hero section
│   ├── Image container (relative, rounded-3xl, h-260)
│   │   ├── Background image (brightness 0.55, saturate 0.8)
│   │   ├── Gradient overlay
│   │   ├── GoldPill "Michelin ·· Two Stars" (top-4 right-4)
│   │   └── Text content (bottom-5 left-5 right-5)
│   │       ├── Greeting (mono, tracking-wide)
│   │       └── Heading (serif, text-3xl, leading-tight)
├── Upcoming reservation (GlassCard glow, p-5)
│   ├── Header row
│   │   ├── GoldPill "Upcoming"
│   │   ├── Heading (serif, text-xl)
│   │   ├── Subtext (mono, text-xs)
│   │   └── Icon box (48x48, GOLD_LIGHT background)
│   ├── Info row (gap-4)
│   │   ├── Calendar icon + text
│   │   ├── Clock icon + text
│   │   └── Users icon + text
│   ├── Divider (gradient)
│   └── "VIEW DETAILS" button
├── Tonight's specials
│   ├── Header row
│   │   ├── Heading (serif, text-lg)
│   │   └── "SEE ALL" link
│   └── Special items (flex flex-col gap-3)
│       └── GlassCard (p-4)
│           ├── Image with icon badge
│           ├── Name + price row
│           └── Description
├── Quick links (grid grid-cols-2 gap-3)
│   ├── Nearby card (GlassCard p-4)
│   └── Reviews card (GlassCard p-4)
├── Ambience card (GlassCard overflow-hidden)
│   ├── Image (h-36, brightness 0.45)
│   ├── Gradient overlay
│   └── Text content
└── Spacer (h-20)
```

#### LocationsPage.tsx
```
LocationsPage (flex flex-col gap-5)
├── Header
│   ├── GoldPill "Nearby"
│   ├── Heading (serif, text-2xl)
│   └── Subtext (sans, text-xs)
├── Map placeholder (rounded-2xl, h-180)
│   ├── SVG grid pattern
│   ├── Road lines
│   ├── Location pins (4 interactive)
│   ├── Your location marker
│   └── Label "LONDON · W1"
├── Selected location detail (GlassCard glow)
│   ├── Image (h-28, brightness 0.5)
│   ├── Gradient overlay
│   ├── Status badge (Open/Closed)
│   ├── Name + address
│   ├── Info row (rating, distance, phone)
│   ├── Tags row
│   ├── Divider
│   └── Chef info + Reserve button
├── Location list (flex flex-col gap-3)
│   └── Location item (GlassCard p-4)
│       ├── Icon box (32x32)
│       ├── Name + distance
│       ├── Address preview
│       └── Chevron right
└── Spacer (h-20)
```

#### MenuPage.tsx
```
MenuPage (flex flex-col gap-5)
├── Header
│   ├── GoldPill "Menu"
│   ├── Heading (serif, text-2xl)
│   └── Description (sans, text-xs)
├── Section tabs (flex gap-2, overflow-x-auto)
│   └── Tab buttons (4: Tasting, À la Carte, Dessert, Wines)
├── Tab content (conditional render)
│   ├── TastingTab
│   │   ├── Course items (GlassCard p-4)
│   │   │   ├── Course number (mono)
│   │   │   ├── Name
│   │   │   └── Note
│   │   └── Price card (GlassCard glow)
│   ├── CarteTab
│   │   └── Section groups (gap-6)
│   │       ├── Section header (mono, tracking-wide)
│   │       └── Items (GlassCard p-4)
│   │           ├── Icon box (28x28)
│   │           ├── Name + price
│   │           └── Description
│   ├── DessertTab
│   │   ├── Intro text
│   │   ├── Dessert cards (GlassCard overflow-hidden)
│   │   │   ├── Image (h-32)
│   │   │   ├── Gradient overlay
│   │   │   ├── Note badge
│   │   │   ├── Name + desc + price
│   │   └── Cheese trolley card
│   └── WinesTab
│       ├── Intro text
│       └── Wine region cards (GlassCard overflow-hidden)
│           ├── Header button
│           ├── Expanded content
│           │   ├── Divider
│           │   ├── Table header
│           │   └── Wine rows
└── Spacer (h-20)
```

#### ProfilePage.tsx
```
ProfilePage (flex flex-col gap-5)
├── Avatar card (GlassCard glow, p-6)
│   ├── Avatar row
│   │   ├── Avatar circle (64x64)
│   │   │   ├── User icon
│   │   │   └── Award badge
│   │   └── Name + tier label
│   └── Loyalty bar
│       ├── Label row
│       ├── Progress bar (h-1.5)
│       └── Points remaining text
├── Stats row (grid grid-cols-3 gap-3)
│   └── Stat cards (GlassCard p-3)
│       ├── Value (serif, text-2xl)
│       └── Label (mono, text-xs)
├── Tab buttons (flex gap-2)
│   └── Tabs (3: History, Prefs, Settings)
├── Tab content (conditional)
│   ├── History tab
│   │   └── History items (GlassCard p-4)
│   │       ├── Date + menu
│   │       ├── Table + guests
│   │       └── Star rating
│   ├── Preferences tab
│   │   ├── Dining preferences card
│   │   │   └── Pref items (label + value + chevron)
│   │   └── Special occasions card
│   │       └── Occasion items (label + value + heart)
│   └── Settings tab
│       ├── Setting items (GlassCard p-4)
│       │   ├── Icon box (32x32)
│       │   ├── Label + subtext
│       │   └── Chevron right
│       └── Sign out button
└── Spacer (h-20)
```

#### ReservePage.tsx
```
ReservePage (flex flex-col gap-5)
├── Header
│   ├── GoldPill "Reserve"
│   └── Heading (serif, text-2xl)
├── Date selector (GlassCard p-4)
│   ├── Label (mono, tracking-wide)
│   └── Date buttons (flex gap-2, overflow-x-auto)
│       └── Date button (min-w-48)
│           ├── Day (mono, text-9px)
│           └── Date number
├── Guests selector (GlassCard p-4)
│   ├── Label (mono, tracking-wide)
│   └── Guest buttons (flex gap-2, flex-wrap)
│       └── Guest button (36x36 circle)
├── Time selector (GlassCard p-4)
│   ├── Label (mono, tracking-wide)
│   └── Time buttons (flex flex-wrap gap-2)
│       └── Time button (pill)
├── Confirm button (w-full, py-4)
│   └── Text "CONFIRM RESERVATION · X GUEST(S)"
└── Spacer (h-20)
```

#### ReviewsPage.tsx
```
ReviewsPage (flex flex-col gap-5)
├── Header
│   ├── GoldPill "Reviews"
│   └── Heading (serif, text-2xl)
├── Summary card (GlassCard glow, p-5)
│   ├── Overall rating (text-5xl + stars)
│   ├── Distribution bars
│   ├── Divider
│   └── Breakdown grid (grid-cols-4)
├── Filter pills (flex gap-2, overflow-x-auto)
│   └── Filter buttons (4: All, 5★, 4★, 3★)
├── Review cards (flex flex-col gap-3)
│   └── Review card (GlassCard p-5)
│       ├── Header (avatar + author + date + stars + verified)
│       ├── Tags (dish + location)
│       ├── Title
│       ├── Body (with read more toggle)
│       ├── Divider
│       └── Footer (helpful + reply buttons)
├── Write review CTA (GlassCard p-5, text-center)
│   ├── Heading (serif, italic)
│   ├── Subtext (sans)
│   └── "WRITE A REVIEW" button
└── Spacer (h-20)
```

#### SavedPage.tsx
```
SavedPage (flex flex-col gap-5)
├── Header
│   ├── GoldPill "Saved"
│   └── Heading (serif, text-2xl)
├── Saved items (map)
│   └── Saved card (GlassCard overflow-hidden)
│       ├── Image (h-28, brightness 0.55)
│       ├── Gradient overlay
│       ├── Text content
│       │   ├── Location label
│       │   ├── Name
│       │   └── Price
│       └── Heart button (top-3 right-3)
├── Empty state (if no items)
│   ├── Utensils icon (32px)
│   └── "No saved items yet" text
└── Spacer (h-20)
```

---

## SHARED COMPONENTS

### GlassCard (GlassCard.tsx)
```
GlassCard
├── Container (relative, rounded-2xl, overflow-hidden)
│   ├── Background (SURFACE, glass-blur)
│   ├── Border (GOLD_BORDER)
│   ├── Shadow (glass-shadow or glass-glow-shadow)
│   ├── Top highlight line (absolute, top-0, gradient)
│   └── Children content
```

### GoldPill (GoldCard.tsx)
```
GoldPill
├── Span (inline-flex, items-center, gap-1.5)
│   ├── Background (GOLD_LIGHT)
│   ├── Border (rgba(201,169,110,0.3))
│   ├── Text (mono, text-xs, tracking-wide, uppercase)
│   └── Children (icon + text)
```

---

## LAYOUT

### Container
| Token | Value | Usage |
|-------|-------|-------|
| max-w-sm | 384px | Page content max width |
| px-4 | 16px | Page horizontal padding |
| pt-5 | 20px | Page top padding |
| pb-2 | 8px | Page bottom padding |
| min-h-screen | 100vh | Minimum viewport height |

### Bottom Nav
| Token | Value | Usage |
|-------|-------|-------|
| fixed bottom-0 | Fixed at bottom |
| pb-4 | 16px bottom padding |
| px-4 | 16px horizontal padding |
| GlassCard padding | px-2 py-2 |

### Top Bar
| Token | Value | Usage |
|-------|-------|-------|
| sticky top-0 | Sticky at top |
| z-40 | Layer above content |
| px-5 py-4 | 20px horizontal, 16px vertical |
| background | rgba(13,11,8,0.75) |
| backdrop-filter | blur(20px) |
| border-bottom | 1px solid rgba(201,169,110,0.1) |

---

## TRANSITIONS

| Property | Value | Usage |
|----------|-------|-------|
| transition-all | All properties | Buttons, interactive elements |
| duration-200 | 200ms | Standard transition |
| duration-300 | 300ms | Slower transitions (CTA button) |
| hover:opacity-80 | 80% opacity on hover | Buttons |
| hover:opacity-90 | 90% opacity on hover | Primary buttons |
| active:scale-[0.98] | Scale to 98% on press | CTA button press feedback |

---

## Z-INDEX LAYERING

| Layer | Value | Usage |
|-------|-------|-------|
| z-0 | 0 | Background halos |
| z-10 | 10 | Page content |
| z-40 | 40 | Top navigation bar |
| z-50 | 50 | Bottom navigation bar |

---

## IMAGE FILTERS

| Filter | Value | Usage |
|--------|-------|-------|
| hero-image | brightness(0.55) saturate(0.8) | Hero section images |
| card-image | brightness(0.5) saturate(0.7) | Location card images |
| ambience-image | brightness(0.45) saturate(0.7) | Ambience card images |
| saved-image | brightness(0.55) saturate(0.8) | Saved item images |
| menu-image | brightness(0.6) saturate(0.85) | Menu dessert images |
| dish-image | brightness(0.85) saturate(0.9) | Small dish thumbnails |

---

## LINE HEIGHTS

| Token | Value | Usage |
|-------|-------|-------|
| leading-tight | 1.25 | Hero heading |
| leading-snug | 1.375 | Compact text |
| leading-relaxed | 1.625 | Descriptive text |
| leading-none | 1 | Rating number |
| default | 1.5 | Base text (from theme.css) |

---

## SPECIFIC DIMENSIONS

| Element | Width | Height | Usage |
|---------|-------|--------|-------|
| Hero image | 100% | 260px | Hero section |
| Reservation icon box | 48px | 48px | Upcoming reservation |
| Dish thumbnail | 64px | 64px | Tonight's specials |
| Dish icon badge | 20px | 20px | Small icon on dish |
| Map placeholder | 100% | 180px | Locations map |
| Location detail image | 100% | 112px | Selected location |
| Location list icon box | 32px | 32px | Location list item |
| Avatar | 64px | 64px | Profile avatar |
| Avatar badge | 20px | 20px | Award badge on avatar |
| Menu icon box | 28px | 28px | Menu item icon |
| Dessert image | 100% | 128px | Dessert card |
| Review avatar | 36px | 36px | Review author |
| Date button | 48px (min) | - | Reserve date selector |
| Guest button | 36px | 36px | Reserve guest selector |
| Saved image | 100% | 112px | Saved item |
| Heart button | 32px | 32px | Saved item heart |
| Nav icon | 18px | - | Bottom nav icons |
| Notification bell | 36px | 36px | Top bar bell |
| Notification dot | 6px | 6px | Bell notification indicator |

---

## GRADIENT OVERLAYS

| Gradient | Value | Usage |
|----------|-------|-------|
| hero-gradient | linear-gradient(180deg, rgba(13,11,8,0) 30%, rgba(13,11,8,0.85) 100%) | Hero image text legibility |
| card-gradient-heavy | linear-gradient(90deg, rgba(13,11,8,0.9) 40%, transparent) | Location detail card |
| card-gradient-medium | linear-gradient(90deg, rgba(13,11,8,0.85) 40%, transparent) | Menu dessert card |
| card-gradient-light | linear-gradient(90deg, rgba(13,11,8,0.85) 35%, transparent) | Saved item card |
| card-gradient-ambience | linear-gradient(90deg, rgba(13,11,8,0.7) 50%, transparent) | Ambience card |
| divider-gradient | linear-gradient(90deg, rgba(201,169,110,0.2), transparent) | Horizontal dividers |
| top-highlight | linear-gradient(90deg, transparent, rgba(201,169,110,0.5) 40%, rgba(201,169,110,0.5) 60%, transparent) | Glass card top line |

---

## BACKGROUND HALOS

| Halo | Value | Usage |
|------|-------|-------|
| top-halo | radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,169,110,0.08) 0%, transparent 70%) | Top ambient glow |
| bottom-halo | radial-gradient(ellipse 60% 40% at 80% 80%, rgba(139,90,43,0.06) 0%, transparent 60%) | Bottom ambient glow |

---

## END OF DESIGN TOKENS

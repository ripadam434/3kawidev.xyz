# Design Guidelines: Gaming-Style Interactive Portfolio

## Design Approach
**Reference-Based:** Inspired by Bruno Simon's 3D portfolio and Stripe's product showcases, creating an immersive gaming experience with Discord's visual language. This is an interactive, experience-focused application where visual appeal and engagement are paramount.

## Color System (User-Specified)
- **Primary:** #5865F2 (Discord purple) - CTAs, active states, links
- **Secondary:** #57F287 (Discord green) - success states, online indicators
- **Background:** #2C2F33 (dark grey) - main background
- **Surface:** #36393F (card grey) - cards, overlays, elevated elements
- **Text:** #FFFFFF (white) - primary text
- **Accent:** #FEE75C (yellow) - highlights, attention grabbers, hover glow effects

## Typography System
**Font Families:** Inter (body/UI) and Poppins (headings/display)

**Hierarchy:**
- **Display (Hero):** Poppins Bold, 3.5rem-4.5rem (56-72px), tight line-height
- **H1:** Poppins SemiBold, 2.5rem-3rem (40-48px)
- **H2:** Poppins SemiBold, 2rem (32px)
- **H3:** Poppins Medium, 1.5rem (24px)
- **Body Large:** Inter Regular, 1.125rem (18px)
- **Body:** Inter Regular, 1rem (16px)
- **Small/Captions:** Inter Regular, 0.875rem (14px)

## Layout System
**Spacing:** Use Tailwind units of 2, 4, 6, 8, 12, and 16 for consistent rhythm (p-4, m-8, gap-6, etc.)

**Navigation:** Fixed navbar at top, always visible, semi-transparent background with backdrop blur. Width: full, height: 16-20 units, items centered or justified.

**Popup Overlays:** Full-screen modals (fixed position, z-50) with:
- Dark overlay backdrop (bg-black/80)
- Centered content container (max-w-6xl, 90% viewport height)
- Internal scrolling within popup content
- Close button (top-right, always visible)
- Smooth entrance animations (scale + fade)

**Container Widths:**
- Popup content: max-w-6xl
- Form containers: max-w-2xl
- Admin dashboard: max-w-7xl

## Component Library

### Navigation Bar
Floating/fixed top navbar with glass morphism effect (backdrop-blur-md, bg-surface/90). Items with hover glow using accent color, active state with primary color underline or background.

### Popup/Modal System
Each section (Home, Courses, Projects, Team, Contact) opens as full-screen overlay:
- Enter: Scale from 0.95 to 1 + fade in (300ms)
- Exit: Fade out (200ms)
- Background: Surface color (#36393F)
- Border: Subtle glow using primary/accent colors
- Scrollbar: Custom styled to match theme

### Cards
Gaming-style cards with:
- Background: Surface (#36393F)
- Border: 1px solid with subtle glow on hover
- Border radius: rounded-xl
- Padding: p-6 to p-8
- Hover state: Lift with shadow + border glow (accent/primary)
- Transition: 200-300ms ease

### Buttons
**Primary CTA:** Discord purple background, white text, rounded-lg, px-8 py-3, hover: brightness increase + subtle scale (1.02), glow shadow using primary color

**Secondary:** Transparent with primary border, primary text, same padding, hover: filled with primary background

**Danger/Admin:** Use accent yellow for warnings, green for approvals

**On Images:** Buttons with backdrop-blur-md and semi-transparent backgrounds (no additional hover interactions beyond standard button states)

### Forms
Dark themed with:
- Input fields: Surface background, white text, rounded borders
- Focus state: Primary color border glow
- Labels: Small text above inputs
- Validation: Green/red border colors
- Submit buttons: Primary style

### Admin Dashboard
Table/card hybrid layout:
- Header with filters/search
- Application cards in grid (2-3 columns on desktop)
- Each card shows: applicant info, status badge, action buttons
- Status badges: Color-coded (pending: yellow, approved: green, rejected: red)

## Animations & Transitions
**Philosophy:** Smooth but purposeful, enhancing the gaming feel without distraction

**Key Animations:**
- Popup entrance/exit: 300ms ease-out
- Hover effects: 200ms ease
- Button interactions: 150ms
- Navbar scroll effects: Minimal, maintain fixed position
- Card hovers: Subtle lift (translateY -2px) + glow

**Special Effects:**
- Neon glow on borders/accents using box-shadow with accent/primary colors
- Subtle gradient overlays on hero sections
- Smooth transitions between sections (no page refresh)

## Images Strategy
**No Hero Image Required:** This is a gaming-interface style site with navbar-driven popup navigation. The "home" popup can feature:
- Large display typography with neon effects
- Animated background patterns (subtle geometric shapes or grid)
- User profile integration (Discord avatar when authenticated)

**Project/Portfolio Sections:** Use thumbnail images in card grids, rounded corners, hover zoom effect (scale 1.05)

**Team Section:** Profile images in circular frames with Discord-style online status indicators

## Responsive Approach
- Desktop: Full popup overlays, multi-column grids
- Tablet: 2-column layouts, maintained popups
- Mobile: Single column, full-screen popups, hamburger menu for navbar

## Gaming Aesthetic Details
- Subtle scan-line or grid patterns as background texture
- Glow effects on interactive elements
- Discord-inspired status indicators (green dots for online)
- Pixelated or geometric accent elements
- Sound-reactive hover states (optional visual pulse)
- Console/terminal-inspired typography for code or technical content
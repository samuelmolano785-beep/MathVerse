# Design Guidelines: Mathematical Games Park (Parque Matemático)

## Design Approach: Reference-Based (Educational Gaming)
Drawing inspiration from successful educational platforms like Duolingo, Kahoot, and Khan Academy Kids, combined with amusement park aesthetics to create an engaging, playful learning environment.

**Core Design Principle**: Transform math learning into an exciting amusement park adventure where every game is a fun attraction.

---

## Color Palette

### Primary Brand Colors (Dark Mode)
- **Primary Fun Blue**: 210 85% 55% - Main interactive elements, buttons, game borders
- **Success Green**: 145 70% 50% - Correct answers, achievements, progress
- **Energy Orange**: 25 95% 60% - Call-to-action, excitement moments
- **Carnival Purple**: 270 70% 60% - Secondary accents, special features

### Game-Specific Accent Colors
- **Snake Game**: 160 75% 50% (Teal/Aqua) - Snake body, game arena
- **Domino Game**: 40 80% 55% (Gold/Yellow) - Domino tiles, matches
- **Bingo Game**: 340 75% 55% (Pink/Magenta) - Bingo cards, markers
- **Chatbot**: 200 70% 55% (Sky Blue) - Chat bubbles, AI responses

### Functional Colors
- **Background Dark**: 230 20% 12% - Main app background
- **Card/Surface**: 230 18% 18% - Game containers, cards
- **Error/Wrong**: 0 75% 60% - Incorrect answers (softened red)
- **Neutral Gray**: 220 10% 70% - Secondary text, disabled states

---

## Typography

### Font Families
- **Display/Headings**: 'Fredoka' (Google Fonts) - Playful, rounded, perfect for kids
- **Body/UI**: 'Inter' (Google Fonts) - Clean, highly readable for game text
- **Numbers**: 'Space Mono' (Google Fonts) - Monospace for math problems, scores

### Type Scale
- **Hero Titles**: text-5xl md:text-7xl font-bold - Main game titles
- **Section Headers**: text-3xl md:text-4xl font-semibold - Game sections
- **Game Elements**: text-2xl font-medium - In-game text, questions
- **Body Text**: text-base md:text-lg - Instructions, chat
- **Small Print**: text-sm - Helper text, hints

---

## Layout System

### Spacing Primitives
Using Tailwind units: **2, 4, 6, 8, 12, 16** for consistent rhythm
- Tight spacing: p-2, gap-2 (game grid elements)
- Standard: p-4, gap-4 (cards, containers)
- Generous: p-8, gap-8 (sections)
- Extra room: p-12, p-16 (major sections)

### Grid System
- **Game Selection**: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 - Four main games displayed as park attractions
- **Leaderboard**: grid-cols-2 md:grid-cols-3 - Player scores
- **Bingo Cards**: grid-cols-5 gap-1 - 5x5 bingo grid
- **Domino Tiles**: grid-cols-6 md:grid-cols-8 - Tile arrangement

---

## Component Library

### Navigation
- **Main Menu**: Floating carousel-style game selector with animated park entrance icons
- **Game Tabs**: Pill-style navigation (rounded-full) with active state glow effects
- **Back Button**: Large, prominent "Exit to Park" button in top-left

### Game Cards (Park Attractions)
- Rounded-3xl containers with gradient backgrounds
- Animated hover states (subtle lift, glow)
- Large playful icons (8x8 to 12x12)
- Game title + difficulty selector + play button
- Player count indicator for multiplayer

### Interactive Elements
- **Primary Buttons**: Rounded-full, shadow-lg, bold text, 3D-style with gradient
- **Game Tiles**: Interactive cards with flip animations for reveals
- **Score Display**: Large animated counters with celebration effects on increase
- **Timer**: Circular progress ring with color change (green → yellow → red)

### Snake Game UI
- Full-screen game arena with grid background
- Math problem overlay at top-center (large text-3xl)
- Multiple choice answers as directional controls (arrow-styled buttons)
- Score and level in top corners with badge styling

### Domino Game UI
- Player hand at bottom (card fan layout)
- Game board in center (scrollable chain)
- Equation matching indicators (glowing connections)
- Turn indicator with player avatars

### Bingo Game UI
- 5x5 grid with large numbers (text-2xl)
- Called number display (text-6xl, animated entrance)
- Problem to solve for next number (card overlay)
- "BINGO!" celebration screen with confetti animation

### Chatbot UI
- Floating chat bubble in bottom-right
- Character avatar (friendly robot/owl mascot)
- Message bubbles with tail pointers
- Math rendering for equations (LaTeX-style display)
- Quick action buttons for common requests

### Multiplayer Elements
- **Lobby**: Player cards with ready status indicators
- **Live Updates**: Opponent score ticker, real-time progress bars
- **Victory Screen**: Podium display (1st, 2nd, 3rd) with confetti
- **Waiting Room**: Animated "Finding players..." spinner

---

## Visual Effects & Animations

### Key Interactions
- **Correct Answer**: Scale bounce + green glow + success sound
- **Wrong Answer**: Shake animation + red flash + gentle vibration
- **Level Up**: Fireworks/confetti particle system
- **Game Start**: 3-2-1 countdown with zoom animation
- **Card Flip**: 3D rotate transform for reveals

### Micro-interactions
- Button hover: Slight lift (translate-y-1) + shadow increase
- Score increment: Number count-up animation
- Achievement unlock: Badge slide-in from right with sparkle trail
- Multiplayer join: Player avatar pop-in with bounce

---

## Images & Illustrations

### Hero Section
- **Large Hero Image**: Colorful isometric illustration of a mathematical amusement park with game attractions (Ferris wheel with numbers, rollercoaster tracks forming math symbols, carnival tents representing different games)
- Placement: Full-width header, height 60vh on desktop, 40vh mobile
- Overlay: Semi-transparent gradient (bottom to top) for text readability

### Game Backgrounds
- **Snake Game**: Subtle grid pattern with mathematical symbols watermark
- **Domino**: Wooden table texture (light) for classic feel
- **Bingo**: Carnival-style striped pattern background
- **Chatbot**: Gradient mesh with floating mathematical elements

### Icons & Illustrations
- Each game gets a unique mascot/character illustration
- Use Heroicons for UI elements (consistent icon library)
- Custom game piece graphics (snake head, domino tiles, bingo balls) as SVG

---

## Accessibility & Responsive Design

- **Touch Targets**: Minimum 48x48px (h-12 w-12) for all interactive elements
- **Color Contrast**: WCAG AA compliant, especially for text on game backgrounds
- **Font Sizing**: Responsive scales (base 16px → 18px on larger screens)
- **Mobile-First Games**: Portrait orientation optimized, landscape optional
- **Keyboard Navigation**: Full arrow key support for snake game, tab navigation everywhere
- **Screen Reader**: Clear labels for all game states and math problems

---

## Dark Mode Implementation
- Entire app in dark mode by default (better for extended play, reduces eye strain)
- Slight glow effects on interactive elements for depth
- Vibrant colors pop against dark backgrounds
- Input fields with lighter dark surface (230 18% 22%) and visible borders
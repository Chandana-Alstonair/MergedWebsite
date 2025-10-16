# Employee Cybersecurity Dashboard Design Guidelines

## Design Approach: Material Design System

**Selected Approach**: Design System - Material Design  
**Rationale**: This employee dashboard is function-differentiated with information-dense content. Material Design provides excellent components for data visualization, progress tracking, and interactive learning experiences while maintaining professional enterprise aesthetics.

**Core Design Principles**:
- Clarity over decoration - every element serves employee productivity
- Progressive disclosure - complexity revealed as needed
- Trust through consistency - predictable patterns reduce cognitive load
- Achievement visibility - gamification elements motivate engagement

---

## Color Palette

**Primary Colors**:
- **Primary Brand**: 221 83% 53% (Deep Indigo - trust, security, professionalism)
- **Primary Light**: 221 77% 65% (for hover states and accents)
- **Primary Dark**: 221 88% 42% (for active states)

**Functional Colors**:
- **Success/Complete**: 142 76% 36% (vibrant green for completed training)
- **Warning/Pending**: 38 92% 50% (amber for pending actions)
- **Error/Critical**: 0 84% 60% (red for failed assessments or urgent items)
- **Info**: 199 89% 48% (cyan for notifications and tips)

**Neutral Palette** (Dark Mode Optimized):
- **Background Dark**: 222 47% 11%
- **Surface Dark**: 217 33% 17%
- **Surface Elevated**: 217 33% 21%
- **Text Primary**: 210 40% 98%
- **Text Secondary**: 217 20% 70%
- **Border**: 217 33% 25%

---

## Typography

**Font Stack**: 
- **Primary**: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- **Monospace**: 'JetBrains Mono', 'Fira Code', monospace (for compliance codes, scores)

**Scale & Weights**:
- **Hero/Page Title**: text-4xl font-bold (36px)
- **Section Headers**: text-2xl font-semibold (24px)  
- **Card Titles**: text-lg font-semibold (18px)
- **Body Text**: text-base font-normal (16px)
- **Metadata/Labels**: text-sm font-medium (14px)
- **Captions**: text-xs font-normal (12px)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-6 (cards), p-8 (sections)
- Element gaps: gap-4 (tight groups), gap-6 (card grids), gap-8 (section spacing)
- Page margins: px-6 md:px-12 (responsive horizontal padding)

**Grid Structure**:
- Dashboard: 12-column grid with responsive breakpoints
- Training cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Sidebar navigation: fixed 280px width on desktop, drawer on mobile
- Main content area: max-w-7xl mx-auto

---

## Component Library

### Navigation & Structure
- **Sidebar Navigation**: Fixed left sidebar (280px) with collapsible sections for Training, Policies, Assessments, Achievements
- **Top Bar**: User profile, notification bell with badge counter, quick actions
- **Breadcrumbs**: Show current location in training path

### Core Dashboard Components

**Training Module Cards**:
- Elevated surface with image thumbnail or icon
- Progress ring showing completion percentage (circular progress)
- Title, duration estimate, and status badge
- CTA button "Continue" or "Start Module"
- Hover effect: subtle elevation increase (shadow-md to shadow-lg)

**Progress Indicators**:
- Linear progress bars for overall completion (h-2 rounded-full)
- Circular progress for individual modules (using Material Design progress circles)
- Step indicators for multi-part assessments (numbered circles connected by lines)

**Compliance Score Card**:
- Large percentage display (text-5xl) with trend indicator (up/down arrow)
- Mini bar chart showing 30-day history
- Comparison text: "Above team average" or "Action needed"

**Leaderboard Table**:
- Sticky header row with sorting indicators
- Rank, employee name, score, badges earned columns
- Current user row highlighted with subtle background accent
- Top 3 rows with medal icons (gold, silver, bronze)

**Certificate Display**:
- Card layout with certificate preview thumbnail
- Download/share buttons
- Completion date and credential verification code
- Achievement badges shown as icon grid

**Policy Cards**:
- Document icon with policy title and version number
- "Acknowledged" checkmark or "Review Required" badge
- Expandable section showing policy summary
- "Acknowledge" button at bottom

**Assessment/Quiz Interface**:
- Question counter (Question 3 of 10)
- Large, readable question text
- Answer options as radio buttons or checkboxes with full-width clickable areas
- Submit button (disabled until answered)
- Instant feedback overlay with explanation (green/red background tint)

**Task Checklist**:
- Grouped by priority (Critical, This Week, Upcoming)
- Checkbox with task description
- Due date badge (color-coded: red if overdue, amber if soon, gray if future)
- Quick action link ("Start Now" or "Review")

**Notification Center**:
- Dropdown panel with scrollable notification list
- Unread indicator (blue dot) on items
- Notification types: Training assigned, Policy update, Achievement unlocked
- Mark as read / Mark all as read actions

### Data Display
- **Stats Cards**: Large number with label, icon, and trend indicator
- **Charts**: Use Chart.js or Recharts for progress over time, score comparisons
- **Badges**: Pill-shaped indicators for status (In Progress, Completed, Overdue, New)

---

## Animations & Interactions

**Micro-interactions** (minimal, purposeful only):
- Progress bar fills smoothly on load (duration-500)
- Success confetti on assessment completion (brief celebration)
- Notification badge pulse animation when new items arrive
- Card hover: transform scale-105 transition-transform duration-200

**NO gratuitous animations** - maintain focus on productivity

---

## Images

**Where to Use Images**:
1. **Training Module Cards**: Thumbnail images representing module topic (e.g., phishing hook for phishing training, lock icon for password training) - use 16:9 aspect ratio images at card top
2. **Certificate Backgrounds**: Decorative background patterns on achievement certificates
3. **Empty States**: Friendly illustrations when no training assigned ("You're all caught up!")
4. **Assessment Success**: Checkmark or trophy icon on completion screen

**Image Style**: 
- Illustrations: Flat, modern style with primary color palette
- Icons: Material Design icon set or Heroicons
- Photography: Professional but approachable (if showing people in training contexts)

**NO large hero image** - this is a functional dashboard, not a marketing page. Start immediately with actionable content.

---

## Accessibility & Dark Mode

- All interactive elements minimum 44x44px touch targets
- Form inputs with visible focus states (ring-2 ring-primary)
- Color contrast ratios exceeding WCAG AA standards
- Dark mode as default with consistent implementation across all inputs, cards, and overlays
- Screen reader labels on all icon-only buttons
- Keyboard navigation support with visible focus indicators

---

## Key Differentiators

- **Achievement-Driven Design**: Visual celebration of progress with certificates, badges, and leaderboard
- **Task-Oriented Layout**: Everything organized by what employees need to do, not by system structure
- **Contextual Help**: Embedded tooltips and info icons explaining compliance requirements
- **Mobile-First Training**: Large touch targets, readable without zoom, offline support for content
- **Progressive Disclosure**: Advanced compliance details hidden until needed, keeping interface clean for most users
# CallSentinel - Ransomware Call Detection Training Platform

A consent-first, full-stack defensive cybersecurity platform for recognizing and responding to ransomware extortion attempts. Built with Next.js 16, Supabase, Framer Motion, and Tailwind CSS v4.

## 🚨 Safety Notice

**TRAINING ONLY** — This platform is designed for defensive educational purposes. All scenarios are fictional and must not be used for real-world extortion, unsolicited contact, or illegal activity. Always obtain explicit organizational consent before deployment.

---

## Table of Contents

- [Design System](#design-system)
- [Animation Patterns](#animation-patterns)
- [Component Library](#component-library)
- [Accessibility](#accessibility)
- [Development Guide](#development-guide)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)

---

## Design System

### Color Palette

The design uses a professional, security-focused color scheme based on OKLch color space for better perceptual consistency.

#### Primary Colors
- **Primary (Dark Blue)**: `oklch(0.205 0 0)` — Trust, security, authority
- **Primary Foreground**: `oklch(0.985 0 0)` — White text on primary
- **Background**: `oklch(1 0 0)` — Clean white in light mode
- **Foreground**: `oklch(0.145 0 0)` — Dark text for readability

#### Semantic Alert Colors
- **Suspicious (Red)**: `oklch(0.577 0.245 27.325)` — High-threat classification
- **Benign (Green)**: Implicit green via success states
- **Ambiguous (Yellow)**: Implicit yellow via warning states

#### Dark Mode
Automatically adjusts all colors for reduced eye strain and proper contrast:
- Background becomes dark (`oklch(0.145 0 0)`)
- Text becomes light (`oklch(0.985 0 0)`)
- All accent colors shift to maintain WCAG AA+ contrast

### Typography

**Font Stack**: Geist (sans-serif), Geist Mono (monospace)

\`\`\`css
/* In app/globals.css */
--font-sans: "Geist", "Geist Fallback";
--font-mono: "Geist Mono", "Geist Mono Fallback";
\`\`\`

#### Scale
- **Display**: Text used for hero titles (1.875rem / 30px)
- **Heading**: Section headers (1.5rem / 24px)
- **Subheading**: Component titles (1.125rem / 18px)
- **Body**: Default text (1rem / 16px)
- **Small**: Secondary text, labels (0.875rem / 14px)
- **Tiny**: Badges, meta data (0.75rem / 12px)

**Line Height**: 1.4–1.6 (using Tailwind's `leading-relaxed` and `leading-6`)

### Spacing System

All spacing adheres to the Tailwind scale (4px base unit):

\`\`\`
xs: 0.5rem (4px)
sm: 0.625rem (5px)
md: 1rem (8px)
lg: 1.5rem (12px)
xl: 2rem (16px)
2xl: 2.5rem (20px)
3xl: 3rem (24px)
\`\`\`

**Usage Rule**: Use `gap` classes for component spacing, avoid `space-*` utilities.

\`\`\`tsx
// ✅ Good: Gap-based spacing
<div className="flex flex-col gap-4">

// ❌ Avoid: Space utilities
<div className="flex flex-col space-y-4">
\`\`\`

### Radius

**Default Border Radius**: `0.625rem` (10px)

- `rounded-sm`: `calc(var(--radius) - 4px)` — 6px (small inputs, badges)
- `rounded-md`: `calc(var(--radius) - 2px)` — 8px (cards, modals)
- `rounded-lg`: `var(--radius)` — 10px (main component default)
- `rounded-xl`: `calc(var(--radius) + 4px)` — 14px (large surfaces)

---

## Animation Patterns

### Philosophy

All animations in CallSentinel:
1. **Respect user preferences**: Check `prefers-reduced-motion` before animating
2. **Enhance, don't distract**: Use subtle, purposeful transitions
3. **Quick feedback**: ~300-450ms duration for UI interactions
4. **Accessible springs**: Damping 20+, stiffness 300+ to avoid jarring effects

### Framer Motion Hooks

#### useReducedMotion Check

\`\`\`tsx
import { useMediaQuery } from "@/hooks/use-media-query"

function MyComponent() {
  const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)")
  
  const variants = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45 },
      }

  return <motion.div {...variants}>Content</motion.div>
}
\`\`\`

### Standard Animation Variants

#### 1. Entrance Animation (Cards, Dialogs)

\`\`\`tsx
const entranceVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.45, ease: "easeOut" },
}

<motion.div {...entranceVariants}>
  Slides in from bottom with fade
</motion.div>
\`\`\`

**Use Case**: Scenario cards appearing on initial load, modal dialogs opening.

#### 2. Hover Scale Animation (Interactive Cards)

\`\`\`tsx
const hoverVariants = {
  whileHover: { scale: 1.02, y: -4 },
  transition: { type: "spring", damping: 20, stiffness: 300 },
}

<motion.div {...hoverVariants}>
  Subtle lift and grow on hover
</motion.div>
\`\`\`

**Use Case**: Detector cards, action buttons, clickable scenarios.

#### 3. Spring Modal (Focus-Intensive Dialogs)

\`\`\`tsx
const springModalVariants = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.98, opacity: 0 },
  transition: { type: "spring", damping: 20, stiffness: 300 },
}

<motion.div {...springModalVariants}>
  Playful, energetic modal entry
</motion.div>
\`\`\`

**Use Case**: Simulator modal, confirmation dialogs, high-stakes interactions.

#### 4. Pulse Alert Animation (Threats)

\`\`\`tsx
const pulseVariants = {
  initial: { scale: 1 },
  animate: { scale: [1, 1.05, 1] },
  transition: { duration: 2, repeat: Infinity },
}

<motion.div {...pulseVariants}>
  Alert indicator
</motion.div>
\`\`\`

**Use Case**: "Suspicious" threat badges, urgent notifications.

#### 5. Progress Bar Animation

\`\`\`tsx
const progressVariants = {
  initial: { width: 0 },
  animate: { width: "100%" },
  transition: { duration: 0.8, ease: "easeOut" },
}

<motion.div {...progressVariants}>
  Completion bar
</motion.div>
\`\`\`

**Use Case**: User progress tracking, scenario completion indicators.

### Reduced Motion Handling

For every animation, provide a no-motion fallback:

\`\`\`tsx
const motionProps = prefersReduced
  ? {} // No animation for accessibility
  : {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.45 },
    }

<motion.div {...motionProps}>Respects user preference</motion.div>
\`\`\`

---

## Component Library

### Core Components

#### DetectorCard

Displays a training scenario with classification label and interaction prompt.

\`\`\`tsx
import { DetectorCard } from "@/components/detector-card"

<DetectorCard
  scenario={{
    id: "550e8400...",
    title: "Clear Ransomware Threat",
    label: "suspicious",
    description: "Immediate payment demand with threat.",
  }}
  onClick={() => setModalOpen(true)}
  userGuess="suspicious"
  showResult={true}
/>
\`\`\`

**Features**:
- Color-coded by classification (red/green/yellow)
- Hover scale animation (1.02x)
- Result feedback with checkmark/alert icons
- Accessible ARIA labels
- Dark mode support

#### ScenarioModal

Interactive modal for playing and analyzing call transcripts.

\`\`\`tsx
import { ScenarioModal } from "@/components/scenario-modal"

<ScenarioModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  scenario={selectedScenario}
  onSubmitGuess={(label) => submitGuess(label)}
/>
\`\`\`

**Features**:
- Speech synthesis audio playback
- Line-by-line transcript highlighting
- Detection signal breakdown (lexical, behavioral, prosodic)
- Classification buttons (Suspicious / Benign / Ambiguous)
- Instant feedback on correctness
- Keyboard accessible (Escape to close)
- Respects `prefers-reduced-motion`

#### Card (UI Component)

Base card wrapper from shadcn/ui.

\`\`\`tsx
import { Card } from "@/components/ui/card"

<Card className="p-6 hover:shadow-lg">
  Card content
</Card>
\`\`\`

#### Button

Primary and secondary button styles.

\`\`\`tsx
import { Button } from "@/components/ui/button"

<Button variant="default">Primary</Button>
<Button variant="outline">Secondary</Button>
<Button variant="destructive">Delete</Button>
\`\`\`

#### Badge

Small label for classifications.

\`\`\`tsx
import { Badge } from "@/components/ui/badge"

<Badge variant="default" className="bg-red-100 text-red-800">
  Suspicious
</Badge>
\`\`\`

---

## Accessibility

### WCAG AA Compliance

All components meet WCAG 2.1 Level AA standards:

- **Contrast Ratio**: Minimum 4.5:1 for text on background
- **Focus Management**: Visible focus indicators on all interactive elements
- **Keyboard Navigation**: Full keyboard support for modals, forms, and cards
- **Screen Reader Support**: Semantic HTML, ARIA labels, and live regions

### Accessibility Checklist

\`\`\`tsx
// ✅ Semantic HTML
<main role="main">
<header role="banner">
<nav role="navigation">

// ✅ ARIA Labels
<button aria-label="Close modal">×</button>
<article aria-label="Detection summary card">

// ✅ Skip Links (Homepage)
<a href="#main-content" className="sr-only">
  Skip to main content
</a>

// ✅ Reduced Motion
const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)")

// ✅ Color Not Alone
<div className="flex items-center gap-2">
  <AlertTriangle className="w-5 h-5 text-red-600" />
  <span>Suspicious</span>
</div>
\`\`\`

### Focus Trap in Modal

The simulator modal implements focus management:

\`\`\`tsx
// In scenario-modal.tsx
// - Focuses first interactive element on open
// - Traps focus within modal (Tab cycles through buttons)
// - Closes on Escape key
// - Restores focus to trigger element on close
\`\`\`

---

## Development Guide

### Setting Up Design Tokens

Add custom tokens to `tailwind.config.js`:

\`\`\`js
export default {
  theme: {
    extend: {
      colors: {
        primary: "hsl(var(--primary))",
        suspicious: "hsl(0 84% 60%)",  // Red
        benign: "hsl(142 71% 45%)",    // Green
        ambiguous: "hsl(45 93% 47%)",  // Yellow
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
}
\`\`\`

### Creating New Animated Components

1. **Import required hooks**:
   \`\`\`tsx
   import { motion } from "framer-motion"
   import { useMediaQuery } from "@/hooks/use-media-query"
   \`\`\`

2. **Check for reduced motion**:
   \`\`\`tsx
   const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)")
   \`\`\`

3. **Define animation variants**:
   \`\`\`tsx
   const variants = prefersReduced
     ? {}
     : {
         initial: { opacity: 0, y: 12 },
         animate: { opacity: 1, y: 0 },
         transition: { duration: 0.45 },
       }
   \`\`\`

4. **Wrap component**:
   \`\`\`tsx
   <motion.div {...variants}>Your content</motion.div>
   \`\`\`

### Best Practices

\`\`\`tsx
// ✅ Good: Respect preferences, use semantic colors
export function MyCard({ data }) {
  const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)")
  
  return (
    <motion.div
      className="bg-card text-card-foreground border border-border rounded-lg p-4"
      {...(prefersReduced ? {} : { whileHover: { scale: 1.02 } })}
    >
      {data.title}
    </motion.div>
  )
}

// ❌ Avoid: Hardcoded colors, no motion preference check
function BadCard({ data }) {
  return (
    <div className="bg-white text-black border border-gray-300 hover:scale-110 transition">
      {data.title}
    </div>
  )
}
\`\`\`

---

## Database Schema

### Tables Overview

#### `scenarios` (Public)
Training scenarios for the detection platform.

\`\`\`sql
CREATE TABLE scenarios (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  transcript TEXT NOT NULL,
  label TEXT NOT NULL, -- 'suspicious', 'benign', 'ambiguous'
  detection_signals JSONB NOT NULL,
  explanation TEXT,
  expected_action TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

#### `profiles` (Auth-Linked)
User profiles with role management.

\`\`\`sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT,
  full_name TEXT,
  role TEXT DEFAULT 'user', -- 'user', 'admin'
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

#### `user_progress` (Private)
Track user progress on scenarios.

\`\`\`sql
CREATE TABLE user_progress (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id),
  scenario_id UUID NOT NULL REFERENCES scenarios(id),
  completed_at TIMESTAMP,
  user_classification TEXT, -- User's guess
  is_correct BOOLEAN,
  attempts INT DEFAULT 0,
  UNIQUE(user_id, scenario_id)
);
\`\`\`

#### `detection_history` (Private)
Store all detection attempts for analytics.

\`\`\`sql
CREATE TABLE detection_history (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id),
  scenario_id UUID NOT NULL REFERENCES scenarios(id),
  user_guess TEXT,
  is_correct BOOLEAN,
  timestamp TIMESTAMP DEFAULT NOW()
);
\`\`\`

### Row-Level Security (RLS)

- Users can only view their own progress and detection history
- Admins can view and manage all scenarios
- Scenarios are readable by all authenticated users

---

## API Reference

### POST /api/scenarios

Fetch all public training scenarios.

**Response**:
\`\`\`json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "title": "Clear Ransomware Threat",
    "label": "suspicious",
    "description": "Immediate payment demand...",
    "transcript": "Hello, this is Marcus from..."
  }
]
\`\`\`

### POST /api/calls/detect

Run detection on a transcript.

**Request**:
\`\`\`json
{
  "transcript": "Your files are encrypted...",
  "user_id": "user-uuid"
}
\`\`\`

**Response**:
\`\`\`json
{
  "label": "suspicious",
  "confidence": 0.92,
  "signals": {
    "lexical": ["encrypted", "pay"],
    "behavioral": ["urgency", "threat"]
  }
}
\`\`\`

### GET /api/progress

Fetch user progress across all scenarios.

**Response**:
\`\`\`json
{
  "completed": 3,
  "accuracy_rate": 0.87,
  "total_attempts": 4,
  "scenarios": [
    {
      "scenario_id": "...",
      "is_correct": true,
      "user_classification": "suspicious"
    }
  ]
}
\`\`\`

---

## Deployment

### Prerequisites
- Node.js 18+
- Supabase project (connected via environment variables)
- Vercel account (optional, but recommended)

### Environment Variables

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
\`\`\`

### Deploy to Vercel

\`\`\`bash
npm run build
vercel deploy
\`\`\`

### Run Database Migrations

Execute SQL scripts from `/scripts` in your Supabase dashboard:
1. `scripts/001_create_tables.sql`
2. `scripts/002_seed_scenarios.sql`

---

## Contributing

When adding new features:

1. **Follow design guidelines**: Use design tokens, respect reduced motion
2. **Maintain accessibility**: WCAG AA compliance for all new components
3. **Document animations**: Include variant descriptions in comments
4. **Test with screen readers**: VoiceOver (Mac), NVDA (Windows)
5. **Test reduced motion**: Simulate with DevTools

---

## Safety & Compliance

- **Training Only**: All content is fictional and educational
- **Consent-First**: Always obtain user consent before recording/analysis
- **Data Retention**: Default 30-day retention policy
- **RLS Enforcement**: Row-level security on all private data
- **Audit Logging**: All access logged with timestamp

---

## License

Educational use only. Do not use for real-world extortion or illegal activity.

---

## Support

For issues or questions:
1. Check the [Design System](#design-system) section
2. Review [Component Library](#component-library) examples
3. Refer to [Accessibility](#accessibility) guidelines
4. Open an issue in the repository

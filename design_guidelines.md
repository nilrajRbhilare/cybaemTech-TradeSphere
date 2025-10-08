# TradeSphere Design Guidelines

## Design Approach
**Reference-Based: Alibaba.com Mobile + Premium B2B Marketplace**

Drawing inspiration from Alibaba's mobile app excellence while elevating with modern glassmorphism and gradient aesthetics. The design balances professional B2B credibility with contemporary visual appeal, optimized for mobile-first interaction.

**Core Principles:**
- Trust through verified badges and professional UI
- Efficiency with quick actions and smart navigation
- Visual hierarchy emphasizing products and suppliers
- Touch-optimized interactions (44px minimum touch targets)

## Color Palette

**Light Mode:**
- Primary: 220 90% 56% (Alibaba-inspired professional blue)
- Secondary: 220 15% 25% (Dark slate for text)
- Accent: 142 76% 36% (Trust green for verified/success states)
- Surface: 0 0% 100% (White cards)
- Background: 220 15% 97% (Soft gray)

**Dark Mode:**
- Primary: 220 90% 60% (Lighter blue for contrast)
- Secondary: 220 15% 85% (Light text)
- Accent: 142 70% 45% (Brighter green)
- Surface: 220 15% 15% (Dark cards with subtle blue tint)
- Background: 220 15% 10% (Deep background)

**Glassmorphism Elements:**
- Semi-transparent overlays with backdrop-blur-xl
- rgba(255, 255, 255, 0.1) for dark mode glass
- rgba(255, 255, 255, 0.8) for light mode glass

## Typography

**Font Stack:** Inter (via Google Fonts) for clean, professional readability

**Scale:**
- Hero/Display: text-3xl font-bold (30px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles: text-base font-semibold (16px)
- Body Text: text-sm font-normal (14px)
- Captions/Meta: text-xs font-normal (12px)

**Mobile Optimization:** Minimum 14px for body, 16px for inputs (prevents iOS zoom)

## Layout System

**Spacing Primitives:** Consistent use of 4, 8, 16, 24 units
- Card padding: p-4 (16px)
- Section spacing: py-6 or py-8 (24-32px)
- Icon margins: m-2 (8px)
- Screen edges: px-4 (16px safe area)

**Container Widths:**
- Full-width sections for cards/lists
- max-w-7xl for centered content areas
- Fixed widths for specific components (search bar, CTAs)

## Component Library

**Navigation:**
- Sticky header with glassmorphism (backdrop-blur)
- Bottom tab navigation (iOS-style) with icons + labels
- Floating Action Button (FAB) for AI assistant - 56×56px, bottom-right

**Cards:**
- Product cards: Rounded-xl, shadow-md, hover:shadow-lg
- Supplier cards: Border-l-4 accent stripe for verified status
- Category cards: Icon + gradient background overlay
- Message bubbles: Rounded-2xl, gradient fills (sender) vs solid (receiver)

**Inputs:**
- Search bar: Rounded-full with icon prefix, backdrop-blur for glass effect
- Filters: Chip-based selection (rounded-full, touch-optimized)
- Forms: Rounded-lg inputs with focus:ring-2 states

**Buttons:**
- Primary: Rounded-lg, full color fill, font-semibold
- Secondary: Rounded-lg, border-2, transparent bg
- Ghost: No border, text-primary color
- Sizes: h-11 (44px) minimum for touch, h-9 for compact

**Badges:**
- Verified: Checkmark icon + green background
- Premium/Gold: Crown icon + gradient gold
- Status indicators: Small dots (online/offline) 8px diameter

**Images:**
- Product images: aspect-square, object-cover, rounded-lg
- Supplier logos: aspect-square, rounded-full, 48×48px
- Banners: aspect-video (16:9), rounded-xl

## Mobile-Specific Patterns

**Gestures:**
- Swipe left on chat items for delete/archive
- Pull-to-refresh on lists
- Horizontal scrolling for categories (snap-scroll)
- Modal bottom sheets for filters/actions

**Navigation:**
- Deep shadows for elevated layers (modals, sheets)
- Smooth page transitions (slide, fade)
- Back button in header (iOS left, Android native)

**List Optimization:**
- FlatList with optimized rendering
- Skeleton loading states (animated gradient)
- Infinite scroll with loading indicators

## Interactions & Animations

**Minimal, Purposeful Animations:**
- Micro-interactions: Scale on press (0.95), ripple effect on Android
- Page transitions: Slide (300ms ease-out)
- Loading states: Skeleton screens with shimmer gradient
- Success states: Checkmark scale + fade (500ms)

**Haptic Feedback:**
- Light haptic on button press
- Medium haptic on important actions (send message, place order)
- No haptics on scrolling or navigation

## Image Strategy

**Hero/Feature Images:**
- Homepage banners: Full-width promotional imagery showcasing products/suppliers
- Category cards: Background images with gradient overlay
- Product pages: High-quality product photography carousel
- Supplier profiles: Cover photo + logo combination

**Placeholder Strategy:**
- Use Unsplash/Pexels for demo product images (B2B industrial products, electronics, textiles)
- Category icons from Heroicons
- Supplier avatars: Generated or stock business photos

## Accessibility & Polish

**Contrast:** WCAG AA minimum (4.5:1 for text)
**Touch Targets:** 44×44px minimum, 8px spacing between
**Dark Mode:** Automatic system preference detection, manual toggle in settings
**Loading States:** Never show empty screens - skeleton loaders everywhere
**Error States:** Inline validation, helpful error messages with retry actions

This design system creates a premium, trustworthy B2B marketplace experience that feels modern yet professional, optimized for mobile while maintaining Alibaba's functional excellence.
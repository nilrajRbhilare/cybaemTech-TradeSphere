# TradeSphere - Global B2B Marketplace

## Overview

TradeSphere is a mobile-first B2B marketplace application inspired by Alibaba.com, designed to connect verified suppliers with buyers globally. The platform features AI-powered search capabilities, real-time messaging, product catalogs, and intelligent trade recommendations. Built with React and Express, it emphasizes mobile optimization, professional UI design with glassmorphism aesthetics, and trust-building through verified badges and supplier credentials.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and dev server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing instead of React Router
- Mobile-first responsive design with Tailwind CSS

**UI Component Library**
- Radix UI primitives for accessible, unstyled components (dialogs, dropdowns, accordions, etc.)
- shadcn/ui design system following "new-york" style preset
- Custom themed components with consistent spacing (4, 8, 16, 24px units)
- Glassmorphism and gradient design patterns for modern B2B aesthetic

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local component state with React hooks for UI interactions
- Custom query client with credentials-based authentication handling

**Styling Approach**
- Tailwind CSS with custom design tokens for colors, spacing, and typography
- CSS variables for theme customization (light/dark mode support)
- Inter font family for professional readability
- Touch-optimized interactions with 44px minimum touch targets for mobile

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for API endpoints
- HTTP server creation with native Node.js `http` module
- Middleware for JSON parsing, URL encoding, and request/response logging
- Development-only Vite middleware integration for HMR

**Data Layer**
- Drizzle ORM configured for PostgreSQL with Neon serverless adapter
- Schema-first approach with Zod validation via drizzle-zod
- In-memory storage implementation (MemStorage) for development/prototyping
- IStorage interface pattern for swappable storage backends

**API Design**
- RESTful API structure with `/api` prefix convention
- Centralized error handling middleware
- Request logging with duration tracking and response truncation
- Credential-based session management ready for implementation

### Design System

**Color Palette Strategy**
- Professional blue primary (220 90% 56%) inspired by Alibaba
- Trust green accent (142 76% 36%) for verified states
- Dual theme support with automatic dark mode detection
- Semantic color tokens (background, foreground, border, card, etc.)

**Typography Scale**
- Hero/Display: 30px bold
- Section Headers: 20px semibold  
- Card Titles: 16px semibold
- Body Text: 14px normal (minimum for mobile readability)
- Captions: 12px normal

**Component Patterns**
- Elevation system with hover/active states (elevate-1, elevate-2)
- Consistent border radius (lg: 9px, md: 6px, sm: 3px)
- Badge variants for supplier verification (verified, gold, premium)
- Touch-friendly interactive elements throughout

### Key Application Features

**Product Discovery**
- Category-based browsing with icon navigation
- AI-powered search with text/voice/image input capabilities
- Flash deals with countdown timers
- Trending products and personalized recommendations

**Supplier Engagement**
- Verified supplier profiles with trust badges (Gold, Premium, Verified)
- Real-time messaging system with read receipts
- Response rate and time metrics display
- Direct inquiry and RFQ submission flows

**Mobile-Optimized Navigation**
- Bottom navigation bar for core sections (Home, Categories, Search, Messages, Profile)
- Sticky headers with back navigation
- Floating AI assistant button for contextual help
- Swipeable promotional banners

## External Dependencies

### Core Runtime Dependencies
- **@neondatabase/serverless** - Neon PostgreSQL serverless driver for database connectivity
- **drizzle-orm** & **drizzle-zod** - Type-safe ORM with Zod schema validation
- **express** - Web server framework for API routes
- **@tanstack/react-query** - Server state management and data fetching

### UI & Interaction
- **@radix-ui/* (multiple packages)** - Accessible UI primitives (dialog, dropdown, tooltip, etc.)
- **wouter** - Lightweight routing library
- **cmdk** - Command menu/palette component
- **date-fns** - Date manipulation and formatting

### AI & External Services
- **@google/genai** - Google Generative AI integration for AI-powered features
- **connect-pg-simple** - PostgreSQL session store (prepared for session management)

### Development Tools
- **vite** & **@vitejs/plugin-react** - Build tooling and React plugin
- **typescript** & **tsx** - TypeScript compilation and execution
- **tailwindcss** & **autoprefixer** - CSS utility framework and processing
- **@replit/vite-plugin-*** - Replit-specific development plugins (error overlay, cartographer, dev banner)

### Database Configuration
- PostgreSQL database via DATABASE_URL environment variable
- Drizzle Kit for schema migrations (output: ./migrations)
- Schema located at ./shared/schema.ts for shared types between client/server

### Asset Management
- Image assets stored in attached_assets directory
- Vite alias configuration for @assets imports
- Static file serving for production builds
# replit.md

## Overview

This is a full-stack web application built with React (frontend) and Express.js (backend) that serves as a workshop registration system for an AI manufacturing workshop. The application features a modern, responsive design using shadcn/ui components and Tailwind CSS, with a PostgreSQL database managed through Drizzle ORM and integrated email notifications via Resend.

## User Preferences

Preferred communication style: Simple, everyday language.
Color scheme: Orange (#EF7728), white, and black instead of blue.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming (orange color scheme)
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **API Style**: RESTful endpoints
- **Middleware**: Custom logging and error handling middleware

### Key Technical Decisions
- **Monorepo Structure**: Client, server, and shared code organized in separate directories
- **Shared Schema**: Common TypeScript types and Zod schemas in `/shared` directory
- **Type Safety**: End-to-end TypeScript with strict configuration
- **Modern Tooling**: ESM modules throughout the application

## Key Components

### Frontend (`/client`)
- **Main App**: Router setup with QueryClient provider and toast notifications
- **Pages**: Home page with registration form, 404 page
- **UI Components**: Complete shadcn/ui component library
- **Hooks**: Custom hooks for mobile detection and toast notifications
- **Styling**: Tailwind configuration with custom color palette and design tokens

### Backend (`/server`)
- **Routes**: Registration endpoints for creating and retrieving registrations
- **Storage**: Abstracted storage interface with in-memory implementation
- **Vite Integration**: Development server with HMR support
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Shared (`/shared`)
- **Database Schema**: Drizzle schema definitions for registrations table
- **Validation**: Zod schemas for type-safe data validation
- **Types**: Shared TypeScript types for consistent data structures

## Data Flow

1. **User Registration**: Form submission → validation → API call → database storage
2. **Data Validation**: Client-side validation with React Hook Form + server-side validation with Zod
3. **Error Handling**: Comprehensive error handling with user-friendly messages
4. **State Management**: TanStack Query manages API calls and caching

### Database Schema
```sql
registrations {
  id: serial (primary key)
  firstName: text (required)
  lastName: text (required)
  email: text (required)
  phone: text (required)
  company: text (required)
  role: text (required)
  industry: text (required)
  interests: json (string array, optional)
  privacyAccepted: boolean (required, default false)
  marketingConsent: boolean (required, default false)
}
```

### Workshop Content
The workshop has been verticalised for manufacturing/production focus:
- **Title**: "COLLEGA L'AI ai tuoi dati di produzione"
- **Subtitle**: "Il protocollo 2025 che collega ChatGPT, Claude & le tue AI ai sistemi di fabbrica"
- **Focus**: Manufacturing-centric content with production planning, preventivazione, MES/ERP integration
- **Target**: Manufacturing professionals, plant managers, production directors

## External Dependencies

### Database
- **PostgreSQL**: Database for permanent storage of registrations
- **Drizzle ORM**: Type-safe database toolkit  
- **Connection**: Uses DATABASE_URL environment variable

### Email System
- **Resend**: Email service for confirmation and notifications
- **Templates**: Professional HTML templates with branding
- **Features**: Confirmation emails to users, admin notifications

### UI/UX
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: SVG icon library
- **React Hook Form**: Form validation and management

### Development Tools
- **Vite**: Fast build tool with HMR
- **TypeScript**: Type safety across the stack
- **ESLint/Prettier**: Code quality and formatting

## Deployment Strategy

### Development
- **Scripts**: `npm run dev` starts both frontend and backend in development mode
- **Hot Reload**: Vite provides instant feedback for frontend changes
- **Database**: Uses Drizzle migrations with `npm run db:push`

### Production
- **Build Process**: 
  1. Frontend builds to `/dist/public` 
  2. Backend builds to `/dist/index.js`
- **Deployment**: Single Node.js server serves both static files and API
- **Database**: Production PostgreSQL database via DATABASE_URL

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)
- `NODE_ENV`: Environment mode (development/production)

### Key Features
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Form Validation**: Multi-layer validation (client + server)
- **Error Handling**: User-friendly error messages in Italian
- **Type Safety**: Full TypeScript coverage with strict configuration
- **Performance**: Optimized builds with code splitting and caching
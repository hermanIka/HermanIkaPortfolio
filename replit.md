# Herman IKA Portfolio Website

## Overview

This is a portfolio website for Herman IKA, an AI automation expert specializing in creating AI agents and automation solutions for entrepreneurs in Africa and Europe. The application is built as a full-stack web application showcasing Herman's expertise, projects, and services in the AI field.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **API Design**: RESTful API structure
- **Middleware**: Custom logging and error handling middleware

### Build System
- **Bundler**: Vite for frontend development and building
- **TypeScript Compilation**: TSC for type checking
- **Build Process**: Vite for frontend, esbuild for backend bundling

## Key Components

### Frontend Components
1. **Navigation**: Fixed navigation with mobile menu support
2. **Hero Section**: Landing section with call-to-action buttons
3. **About Section**: Personal introduction with totem symbolism
4. **Skills Section**: Technical expertise organized by categories
5. **Projects Section**: Portfolio showcase with project details
6. **Services Section**: Business offerings and service descriptions
7. **Contact Section**: Contact form and communication methods
8. **Footer**: Site footer with branding

### Backend Components
1. **Contact API**: Form submission endpoint with validation
2. **Storage Layer**: In-memory storage implementation with interface for future database integration
3. **Error Handling**: Centralized error handling middleware
4. **Logging**: Request/response logging system

### UI System
- **Design Language**: "New York" style from shadcn/ui
- **Color Scheme**: Custom CSS variables for theming
- **Typography**: Inter, Montserrat, and Playfair Display fonts
- **Responsive Design**: Mobile-first approach with breakpoint system

## Data Flow

1. **Client Rendering**: React components render the portfolio interface
2. **Form Submission**: Contact forms validate data client-side using Zod schemas
3. **API Communication**: TanStack Query manages HTTP requests to backend endpoints
4. **Server Processing**: Express routes handle API requests with validation
5. **Response Handling**: Client receives responses and updates UI accordingly

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Hook Form
- **UI Framework**: Radix UI components, Tailwind CSS
- **Validation**: Zod for schema validation
- **HTTP Client**: Native fetch with TanStack Query wrapper
- **Icons**: Font Awesome for iconography
- **Utilities**: class-variance-authority, clsx for styling utilities

### Development Dependencies
- **Build Tools**: Vite, esbuild, TypeScript compiler
- **Replit Integration**: Vite plugins for Replit development environment
- **CSS Processing**: PostCSS, Autoprefixer

### Database Preparation
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database Connection**: @neondatabase/serverless for cloud database connectivity
- **Migrations**: Drizzle Kit for database schema management
- **Schema**: Basic user schema defined in shared directory

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with hot module replacement
- **Replit Integration**: Specialized plugins for Replit environment
- **TypeScript**: Incremental compilation with build info caching

### Production Build
- **Frontend**: Vite builds optimized static assets to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Static Assets**: Served through Express static middleware
- **Environment Variables**: Configuration through environment variables

### Database Integration
- **Current State**: In-memory storage for development
- **Future Migration**: Drizzle ORM ready for PostgreSQL integration
- **Schema Management**: Migration files generated in `migrations` directory
- **Connection**: Neon serverless PostgreSQL configured but not yet implemented

### Asset Management
- **Images**: Stored in `attached_assets` directory
- **Fonts**: Google Fonts integration through CSS imports
- **Icons**: Font Awesome CDN integration

The application is designed as a modern, responsive portfolio website that demonstrates Herman IKA's expertise in AI automation while providing a professional platform for client engagement. The architecture supports future expansion with database integration and additional features while maintaining clean separation of concerns between frontend presentation and backend logic.
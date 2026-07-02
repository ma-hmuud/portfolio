# Shafei

A modern full-stack vehicle management application built with Next.js and Express.js in a monorepo architecture.

## 🏗️ Architecture

This project is organized as a monorepo using **Turborepo** and **pnpm workspaces**, consisting of:

### Applications

- **`apps/web`** - Next.js 15 frontend application with React 19
- **`apps/server`** - Express.js backend API with PostgreSQL database

### Packages

- **`packages/eslint-config`** - Shared ESLint configuration
- **`packages/typescript-config`** - Shared TypeScript configuration

## 🚀 Tech Stack

### Frontend (`apps/web`)

- **Framework**: Next.js 15 with App Router
- **React**: React 19 with React DOM 19
- **Styling**: Tailwind CSS with custom animations
- **UI Components**: Radix UI primitives with custom components
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query for server state
- **Authentication**: Better Auth integration
- **Internationalization**: next-intl for multi-language support
- **Drag & Drop**: @dnd-kit for interactive UI
- **Icons**: Tabler Icons and Lucide React
- **Development**: TypeScript, ESLint, Turbopack

### Backend (`apps/server`)

- **Framework**: Express.js 5
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Better Auth
- **Caching**: Redis with IORedis
- **Job Queue**: BullMQ for background tasks
- **File Storage**: AWS S3 with presigned URLs
- **Email**: SendGrid for transactional emails
- **Whatsapp**: Wasender for Whatsapp notifications
- **File Upload**: Multer middleware
- **Development**: TypeScript, TSX for hot reloading

### DevOps & Tools

- **Monorepo**: Turborepo for build orchestration
- **Package Manager**: pnpm with workspaces
- **Database Migrations**: Drizzle Kit
- **Code Quality**: ESLint + Prettier
- **Type Safety**: TypeScript throughout

## 📋 Prerequisites

- **Node.js** >= 18
- **pnpm** >= 9.0.0
- **PostgreSQL** database
- **Redis** instance

## 🛠️ Development Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd shafei
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Database Setup

Run database migrations:

```bash
cd apps/server
pnpm run db:migrate
```

### 4. Start Development Servers

```bash
# Start all applications in development mode
pnpm dev
```

This will start:

- **Web app**: http://localhost:3000
- **Server API**: http://localhost:3001

## 📦 Available Scripts

### Root Level Commands

```bash
# Development
pnpm dev          # Start all apps in development mode
pnpm build        # Build all applications
pnpm start        # Start all applications in production mode
pnpm lint         # Lint all applications
pnpm format       # Format code with Prettier
pnpm check-types  # Type check all applications
```

### Web App (`apps/web`)

```bash
cd apps/web

pnpm dev          # Start development server with Turbopack
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm typecheck    # Type check without emitting
```

### Server App (`apps/server`)

```bash
cd apps/server

pnpm dev          # Start development server with hot reload
pnpm build        # Build for production
pnpm start        # Start production server
pnpm type-check   # Type check without emitting
pnpm lint         # Run ESLint
pnpm format       # Format code with Prettier
```

## 🗄️ Database

The application uses **PostgreSQL** with **Drizzle ORM** for type-safe database operations.

### Database Commands

```bash
cd apps/server

# Generate migrations
pnpm drizzle-kit generate

# Apply migrations
pnpm drizzle-kit migrate

# Open Drizzle Studio
pnpm drizzle-kit studio
```

### Schema Location

Database schema files are located in `apps/server/src/db/schema/`

## 🔐 Authentication

The application uses **Better Auth** for authentication, providing:

- Session management
- User registration and login
- Password hashing with custom salt
- Integration between frontend and backend

## 🌐 Internationalization

The web application supports multiple languages using **next-intl**:

- Message files located in `apps/web/messages/`
- Automatic locale detection
- Server-side and client-side rendering support

### Production Environment Variables

Ensure all environment variables are properly configured in your production environment, including:

- Database connection strings
- Redis connection details
- AWS S3 credentials
- Email service API keys
- SMS service credentials

## 📁 Project Structure

```
shafei/
├── apps/
│   ├── web/                 # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/         # App Router pages
│   │   │   ├── components/  # React components
│   │   │   ├── lib/         # Utilities and configurations
│   │   │   ├── hooks/       # Custom React hooks
│   │   │   ├── actions/     # Server actions
│   │   │   └── styles/      # Global styles
│   │   └── messages/        # i18n message files
│   └── server/              # Express.js backend
│       ├── src/
│       │   ├── routes/      # API routes
│       │   ├── controllers/ # Route controllers
│       │   ├── services/    # Business logic
│       │   ├── repositories/# Data access layer
│       │   ├── middlewares/ # Express middlewares
│       │   ├── db/          # Database schema and config
│       │   └── lib/         # Utilities
│       └── migrations/      # Database migrations
├── packages/
│   ├── eslint-config/       # Shared ESLint config
│   └── typescript-config/   # Shared TypeScript config
├── turbo.json              # Turborepo configuration
├── pnpm-workspace.yaml     # pnpm workspace configuration
└── railway.toml            # Railway deployment config
```

# AI Agent Instructions for Smart Task Manager Frontend

## Project Overview
This is a Next.js-based frontend for a task management application, built with TypeScript and React. The project follows Next.js 14.x App Router conventions and uses client-side authentication.

## Key Architecture Patterns

### Authentication Flow
- Authentication state is managed through `AuthContext` in `src/contexts/AuthContext.tsx`
- JWT tokens are stored in localStorage and automatically attached to API requests
- Protected routes should wrap components with `AuthProvider` from `src/components/Providers.tsx`

### API Communication
- API calls are centralized in `src/lib/api.ts`
- Base configuration uses axios with interceptors for auth headers
- Default API endpoint is `http://localhost:3001/auth` (configurable via `NEXT_PUBLIC_API_URL`)

### Project Structure
```
src/
  app/              # Next.js App Router pages
    dashboard/      # Protected dashboard area
    login/         # Public auth pages
    register/      # Public registration
  components/      # Shared React components
  contexts/        # React Context providers
  lib/            # Utility functions and API clients
```

## Development Workflows

### Setup and Running
```bash
npm install        # Install dependencies
npm run dev       # Start development server
npm run build     # Production build
npm run lint      # Run ESLint checks
```

### Common Development Tasks
1. Adding new API endpoints:
   - Add typed methods to `authApi` object in `src/lib/api.ts`
   - Include proper error handling and token management

2. Creating protected pages:
   - Place components under `src/app/dashboard/`
   - Access auth state using `useAuth` hook:
   ```typescript
   const { user, loading } = useAuth()
   ```

## Project Conventions

### Authentication
- Always use `useAuth` hook for auth operations
- Check `loading` state before accessing `user` data
- Handle unauthorized states in protected routes

### API Calls
- All API calls should go through the centralized `api` instance
- Use proper typing for request/response data
- Include error handling for network/auth failures

### Component Structure
- Client components must use 'use client' directive when using hooks/interactivity
- Keep authentication logic in dedicated auth components
- Shared components belong in `src/components/`

## Integration Points
1. Backend API (`NEXT_PUBLIC_API_URL`)
   - Authentication endpoints (/login, /register, /profile)
   - JWT token-based authorization
   - JSON response format

## Common Pitfalls
- Remember to add 'use client' directive when using React hooks
- Always handle loading states in authenticated components
- Check for token existence before making authenticated requests
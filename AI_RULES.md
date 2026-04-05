# AI Development Rules - PsiAnamnese

This document outlines the technical standards and library preferences for the PsiAnamnese project.

## Tech Stack
*   **Framework**: Next.js 15+ (App Router) with React 19.
*   **Language**: TypeScript for strict type safety across the entire application.
*   **Styling**: Tailwind CSS v4 using the `@theme` inline configuration and CSS variables for theming.
*   **UI Components**: shadcn/ui primitives built on Radix UI.
*   **Backend & Auth**: Supabase (PostgreSQL, GoTrue Auth) with server-side session management.
*   **Icons**: Lucide React for all UI iconography.
*   **Forms**: React Hook Form for form state management.
*   **Validation**: Zod for schema definitions and runtime validation.
*   **Charts**: Recharts for data visualization in the dashboard.
*   **Notifications**: Sonner for toast notifications.

## Library Usage Rules

### 1. UI & Styling
*   **Components**: Always check `components/ui/` before creating new low-level components. Use shadcn/ui patterns.
*   **Icons**: Use `lucide-react` exclusively. Do not install other icon libraries unless strictly necessary.
*   **Class Merging**: Always use the `cn()` utility from `@/lib/utils` when combining Tailwind classes or handling conditional styles.
*   **Theming**: Use CSS variables (e.g., `var(--primary)`) for colors to ensure compatibility with light/dark modes.

### 2. Data & Backend
*   **Supabase Client**: 
    *   Use `@/lib/supabase/client` for Client Components.
    *   Use `@/lib/supabase/server` for Server Components, Server Actions, and Route Handlers.
*   **Authentication**: Rely on the middleware in `middleware.ts` and the session logic in `lib/supabase/middleware.ts` for route protection.

### 3. Forms & Validation
*   **Validation**: Every form must have a corresponding Zod schema.
*   **Form Logic**: Use `react-hook-form` with the `@hookform/resolvers/zod` resolver.
*   **Inputs**: Use the custom form components in `components/ui/form.tsx` to ensure consistent error messaging and accessibility.

### 4. State & Navigation
*   **Routing**: Use the Next.js `Link` component for internal navigation.
*   **Toasts**: Use the `toast` function from `sonner` for user feedback on actions (success, error, loading).
*   **Modals/Drawers**: Use `Dialog` for desktop-centric modals and `Drawer` (Vaul) for mobile-friendly overlays.

### 5. Code Structure
*   **Pages**: Keep logic in `app/` minimal; delegate complex UI to `components/`.
*   **Types**: Centralize shared interfaces in `lib/types.ts`.
*   **Utilities**: Place reusable logic in `lib/utils.ts` or specific files within `lib/`.
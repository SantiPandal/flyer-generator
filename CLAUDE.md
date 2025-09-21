# Flyer Generator Codebase Guide

## Purpose & Product Goals
- Provide padel tennis organizers with a fast way to produce professional-looking flyers without manual design work.
- Streamline the journey from picking a visual template to publishing a shareable artifact.
- Capture structured tournament details and reuse them across flyer generation, preview, and download experiences.
- Demonstrate an AI-assisted workflow that can later be swapped from mock assets to real image generation.

## Technology Snapshot
- Next.js 14 App Router with React Server Components by default and Client Components where interactivity is required.
- TypeScript for static typing across the app, API routes, and shared model definitions in `types/index.ts`.
- Tailwind CSS 4 (via `@import "tailwindcss";` in `app/globals.css`) with custom design tokens tuned for padel branding.
- Shadcn UI primitives (`components/ui/*`) layered on Tailwind for consistent form controls, cards, buttons, and alerts.
- `ai` SDK with the `@ai-sdk/openai` binding to call OpenAI's `gpt-4o-mini` model inside the `/api/generate-flyer` route.
- Vercel Analytics (`@vercel/analytics/next`) wired into the root layout for lightweight usage tracking.

## High-Level User Journey & Data Flow
1. **Landing / Template discovery** (`app/page.tsx`): renders the `TemplateGallery`, allowing users to scan visual options.
2. **Template selection** (`components/template-gallery`): clicking a template pushes to `/tournament-form?template=<id>` while tracking the selection locally.
3. **Tournament intake** (`app/tournament-form/page.tsx`): a multi-step form collects structured metadata about the event using controlled inputs.
4. **Flyer generation** (`app/preview/page.tsx` → `FlyerPreview`): query params carry the chosen template and serialized form payload; the preview page POSTs to `/api/generate-flyer` to obtain AI-authored copy plus a placeholder image URL.
5. **Download & sharing** (`components/preview/download-options.tsx`): users can trigger temporary downloads (PNG/PDF placeholders) or share the preview link; back/redo actions route them to earlier steps.

## Repository Layout Overview
- `app/`
  - `layout.tsx`: Root HTML shell, global fonts (Playfair Display + Source Sans 3), metadata, and Suspense wrapper.
  - `globals.css`: Tailwind layer imports, OKLCH-based color system, radius tokens, and base element defaults.
  - `page.tsx`: Landing page that houses the template gallery.
  - `tournament-form/`: Client page with the stepper-driven form UX.
  - `preview/`: Client page responsible for fetching and rendering generated flyers.
  - `api/`: Route handlers for flyer generation (`generate-flyer/route.ts`) and template listing (`templates/route.ts`).
- `components/`
  - `template-gallery/`: Template cards and gallery grid used on the landing page.
  - `tournament-form/`: Step components, stepper visualization, and orchestration logic for the form.
  - `preview/`: Flyer preview container, display widget, and download/share controls.
  - `ui/`: Shadcn UI building blocks (button, card, input, label, textarea, alert).
- `lib/utils.ts`: Utility `cn` helper combining `clsx` and `tailwind-merge` for className composition.
- `types/index.ts`: Shared interfaces for templates, tournament payloads, and generated flyer metadata.
- `components.json`: Shadcn configuration describing alias resolution and styling conventions.
- `next.config.ts`: Allows Next Image to fetch remote assets from the `xgnd3o4psz.ufs.sh` host used by mock templates.
- `public/`: Static placeholder assets (SVGs) available via `/public` URLs.

## Frontend Modules in Detail
### Template Gallery (`components/template-gallery`)
- `index.tsx` declares a client component with local `selectedTemplate` state; it renders mock template metadata while routing to the form upon selection.
- `template-card.tsx` wraps `next/image` so template thumbnails benefit from automatic optimization, applying selection rings via Tailwind classes.
- Although `/api/templates` returns a separate template catalog, the gallery currently relies on the in-file `MOCK_TEMPLATES`, making it easy to swap in live data later.

### Tournament Form (`components/tournament-form` + `app/tournament-form/page.tsx`)
- `TournamentForm` handles step progression, form data state (`TournamentData`), submission, and template lookups for the left-hand preview column.
- Step subcomponents (`basic-info-step.tsx`, `details-step.tsx`, `additional-step.tsx`) are simple controlled form fragments that merge updates into the parent state via the `updateFormData` callback.
- `form-steps.tsx` visualizes step progress, leveraging Lucide icons and Tailwind color variants to distinguish completed/current/upcoming steps.
- Submission serializes the entire form to JSON and pushes a new route (`/preview?template=...&data=...`), preserving the full payload without a persistent store.

### Preview Experience (`components/preview` + `app/preview/page.tsx`)
- `FlyerPreview` is a client component that deserializes query params, triggers flyer generation (`fetch("/api/generate-flyer")`), and manages loading/regeneration/error states.
- Successful responses produce a `GeneratedFlyer` object that feeds child components: `FlyerDisplay` for the hero image and key facts, and `DownloadOptions` for exporting or sharing.
- `FlyerDisplay` uses `next/image` to render the returned `flyerUrl` and presents a concise detail summary extracted from the original form submission.
- `DownloadOptions` simulates file downloads by programmatically creating anchor tags; the same remote asset is used for both PNG and PDF downloads until real rendering is implemented.

## API Layer
- **`POST /api/generate-flyer`** (`app/api/generate-flyer/route.ts`)
  - Validates the presence of `templateId` and `tournamentData` in the request body.
  - Builds a granular prompt that blends template styling guidance and tournament metadata before calling `generateText` with the OpenAI `gpt-4o-mini` model.
  - Returns an object with `description` (AI-authored copy), the echoed input, and a mock `flyerUrl` pointing to `/placeholder.svg` with descriptive query params. This is the choke point to swap in a true image generator later.
- **`GET /api/templates`** (`app/api/templates/route.ts`)
  - Provides a canonical list of templates (`Template[]`) with IDs, display names, descriptions, categories, and image paths under `/public`.
  - Not yet consumed by the gallery but ready for a future fetch-driven integration.

## Styling & Visual System
- `app/globals.css` centralizes the visual language: OKLCH colors tailored to padel branding, radii tokens, and CSS custom properties that Tailwind consumes through the `@theme inline` block.
- Tailwind's base layer applies consistent background, foreground, border, and focus styling; `@custom-variant dark` sets up dark mode selectors even though a theme toggle is not yet exposed.
- Fonts are loaded via `next/font` in `app/layout.tsx`, setting Playfair Display (`font-sans`) for headings and Source Sans 3 (`font-mono`) for supporting copy to achieve a premium+sporty feel.

## Types, Utilities & Configuration
- `types/index.ts` defines the contract shared by client and server: template metadata, step form payload, and generated flyer structure. Import aliases (`@/...`) are configured through `tsconfig.json` and echoed in `components.json`.
- `lib/utils.ts` exports the ubiquitous `cn` helper to merge conditional Tailwind classes without duplication.
- `tsconfig.json` enables strict TypeScript, modern module resolution, and the `@/*` alias that resolves to the repository root.
- `package.json` scripts:
  - `npm run dev`: start the dev server on `http://localhost:3000`.
  - `npm run build`: production build for deployment.
  - `npm run start`: serve the built app.
  - `npm run lint`: run Next.js linting with the configured ESLint setup.

## State Management & Routing Notes
- The app relies on React hooks (`useState`, `useEffect`, `useSearchParams`, `useRouter`) instead of external state libraries, keeping state localized to each feature surface.
- Query strings are the glue between steps, making the flow stateless across page reloads but exposing raw JSON in the URL; persisting to `localStorage` or encrypting payloads would be considerations for production.
- Navigation stays within the App Router, so routing actions (`router.push`) are instantaneous and leverage Next's client transitions.

## Current Limitations & Extension Points
- Flyer image generation is mocked; replacing the placeholder URL with a real asset (e.g., from a diffusion model or design template renderer) is the biggest visual upgrade opportunity.
- The template gallery duplicates data already exposed by `/api/templates`; unifying the source of truth would prevent drift.
- Form validation is minimal (HTML `required` attributes only). Integrating `react-hook-form` + `zod` (already in dependencies) would unlock richer validation and error messaging.
- Download options trigger the same remote image for PNG/PDF. Introducing server-side rendering (via `/api`) to produce different file formats would improve fidelity.

## Local Development Tips
- Install dependencies with `npm install` (or `pnpm install`/`yarn install` if preferred) before running any scripts.
- Use `npm run dev` for iterative work; Next.js hot reload handles both client components and route handlers.
- Environment variables are not required today because the OpenAI call uses the `ai` SDK's default resolution. If you add real AI/image endpoints, create a `.env.local` file and reference variables through Next's `process.env` support.

This document should give you the context needed to navigate the codebase, extend the generation flow, or productionize the flyer output pipeline.

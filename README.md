# GraphAI Website

A Next.js App Router site with a GraphAI marketing UI and chat assistant.

## Setup

1. Clone repo:
   ```bash
   git clone <your-repo-url>
   cd GraphAI--3
   ```

2. Install:

   ```bash
   npm install
   ```

3. Copy env file:

   ```bash
   cp .env.example .env.local
   ```

4. Add your OpenAI key to `.env.local`:

   ```
   OPENAI_API_KEY=sk-your-key
   ```

5. Run dev:

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` - Start the dev server
- `npm run build` - Build for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Vitest
- `npm run test:watch` - Run Vitest in watch mode

## Project Structure

- `src/app` - App Router routes and API handlers
- `src/components/layout` - Layout components (navbar/footer)
- `src/components/features` - Feature/page components
- `src/lib/constants` - Static content data
- `src/lib/types` - Shared TypeScript types

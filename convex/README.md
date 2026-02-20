# Convex Backend

This directory contains the Convex backend logic for HypeShelf.

## Setup

1. Install Convex CLI globally:
   ```bash
   npm install -g convex
   ```

2. Login to Convex:
   ```bash
   npx convex login
   ```

3. Initialize Convex in this project:
   ```bash
   npx convex dev
   ```

4. This will create a `convex.json` file and set up your Convex project.

5. Add your `NEXT_PUBLIC_CONVEX_URL` to your `.env.local` file.

## Structure

- `schema.ts` - Database schema definitions
- `queries/` - Read operations (queries)
- `mutations/` - Write operations (mutations)
- `actions/` - Server actions (for complex operations)

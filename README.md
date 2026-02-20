# HypeShelf

A shared recommendations hub for friends - collect and share the stuff you're hyped about.

## Tech Stack

- **Next.js 16** (App Router) - React framework
- **TypeScript** - Type safety
- **Clerk** - Authentication
- **Convex** - Backend and database
- **Tailwind CSS** - Styling
- **React Hook Form + Zod** - Form validation

## Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun
- Clerk account ([sign up here](https://clerk.com))
- Convex account ([sign up here](https://convex.dev))

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Clerk Authentication

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Copy your API keys:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
4. Configure user metadata for roles:
   - Go to Users → Metadata
   - Add a `role` field in public metadata
   - Set values to "admin" or "user"

### 3. Set Up Convex Backend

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
   This will:
   - Create a new Convex project (or link to existing)
   - Generate `convex.json` configuration
   - Start the Convex dev server
   - Provide your `NEXT_PUBLIC_CONVEX_URL`

4. Deploy the schema:
   ```bash
   npx convex deploy
   ```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Convex Backend
NEXT_PUBLIC_CONVEX_URL=https://your-project.convex.cloud
CONVEX_DEPLOY_KEY=your-deploy-key
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
hypeshelf/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Public landing page
│   └── dashboard/         # Authenticated routes
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── recommendations/  # Recommendation components
│   ├── auth/             # Authentication components
│   └── admin/            # Admin-only components
├── convex/               # Convex backend
│   ├── schema.ts         # Database schema
│   ├── queries/          # Read operations
│   ├── mutations/        # Write operations
│   └── actions/          # Server actions
├── lib/                  # Utility functions
├── types/                # TypeScript types
└── middleware.ts         # Clerk middleware
```

## Features

### Public Page
- View latest recommendations
- Sign in to add your own

### Authenticated Experience
- Add recommendations (title, genre, link, blurb)
- View all recommendations
- Filter by genre
- Delete your own recommendations
- See who added each recommendation

### Admin Features
- Delete any recommendation
- Mark recommendations as "Staff Pick"

## Role-Based Access Control

- **Admin**: Can delete any recommendation and mark as Staff Pick
- **User**: Can create and delete only their own recommendations

Roles are managed through Clerk's user metadata. Set the `role` field in public metadata to "admin" or "user".

## Development

### Run Convex Dev Server

In a separate terminal:
```bash
npx convex dev
```

### Build for Production

```bash
npm run build
npm start
```

## Security Considerations

- All role checks are validated server-side in Convex
- User ownership is verified before allowing deletions
- Input validation using Zod schemas
- Environment variables are never committed

## License

This is a take-home assignment project.

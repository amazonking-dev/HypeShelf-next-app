# Quick Start Guide - Running HypeShelf

## ⚠️ IMPORTANT: Run commands from the `hypeshelf` directory!

Make sure you're in the `hypeshelf` folder before running any npm commands:
```bash
cd hypeshelf
```

---

## Option 1: Run Without Backend Services (Basic UI Only)

You can run the app to see the basic structure, but authentication and data features won't work.

### Steps:

1. **Navigate to the project directory:**
   ```bash
   cd hypeshelf
   ```
   ⚠️ **Make sure you're in the `hypeshelf` directory, not the parent directory!**

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

   ⚠️ **Note:** You'll see errors in the console about missing Clerk/Convex keys, but the app should still load.

---

## Option 2: Full Setup with Clerk & Convex (Recommended)

### Step 1: Set Up Clerk (5 minutes)

1. **Create a Clerk account:**
   - Go to [https://clerk.com](https://clerk.com)
   - Sign up for a free account

2. **Create a new application:**
   - Click "Create Application"
   - Choose "Next.js" as your framework
   - Copy your API keys

3. **Get your keys:**
   - In Clerk Dashboard → API Keys
   - Copy `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (starts with `pk_test_`)
   - Copy `CLERK_SECRET_KEY` (starts with `sk_test_`)

4. **Configure user metadata (for roles):**
   - Go to Users → Metadata
   - Add a new field: `role` (type: string)
   - This will be used for admin/user roles

### Step 2: Set Up Convex (5 minutes)

1. **Install Convex CLI:**
   ```bash
   npm install -g convex
   ```

2. **Login to Convex:**
   ```bash
   npx convex login
   ```
   This will open your browser to authenticate.

3. **Initialize Convex in your project:**
   ```bash
   # Make sure you're in the hypeshelf directory first!
   cd hypeshelf
   npx convex dev
   ```
   
   This will:
   - Create a new Convex project (or link to existing)
   - Generate `convex.json` configuration file
   - Start the Convex dev server
   - **Display your `NEXT_PUBLIC_CONVEX_URL`** (copy this!)

4. **Deploy the schema:**
   The schema will be automatically deployed when you run `npx convex dev`

### Step 3: Create Environment Variables

1. **Create `.env.local` file** in the `hypeshelf` directory:

   ```bash
   # In hypeshelf directory
   # Create .env.local file
   ```

2. **Add your keys to `.env.local`:**
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
   CLERK_SECRET_KEY=sk_test_your_key_here

   # Convex Backend
   NEXT_PUBLIC_CONVEX_URL=https://your-project.convex.cloud
   CONVEX_DEPLOY_KEY=your-deploy-key-here
   ```

   **Where to find these:**
   - Clerk keys: Clerk Dashboard → API Keys
   - Convex URL: Output from `npx convex dev` command
   - Convex Deploy Key: Not needed for local dev, only for production

### Step 4: Run the App

1. **Start Convex dev server** (in one terminal):
   ```bash
   # Make sure you're in the hypeshelf directory!
   cd hypeshelf
   npx convex dev
   ```
   Keep this running!

2. **Start Next.js dev server** (in another terminal):
   ```bash
   # Make sure you're in the hypeshelf directory!
   cd hypeshelf
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## Troubleshooting

### Error: "Missing NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY"
- Make sure you created `.env.local` in the `hypeshelf` directory
- Restart the dev server after adding environment variables
- Check that the keys start with `pk_test_` and `sk_test_`

### Error: "Missing NEXT_PUBLIC_CONVEX_URL"
- Run `npx convex dev` first to get your Convex URL
- Make sure the URL is in `.env.local`
- Restart the Next.js dev server

### Clerk Authentication Not Working
- Check that your Clerk keys are correct
- Make sure you've configured the application in Clerk dashboard
- Check browser console for specific errors

### Convex Not Connecting
- Make sure `npx convex dev` is running in a separate terminal
- Check that `NEXT_PUBLIC_CONVEX_URL` matches the URL from Convex
- Verify the schema is deployed (check Convex dashboard)

### Port Already in Use
- Next.js uses port 3000 by default
- If it's taken, use: `npm run dev -- -p 3001`

---

## What Works Without Setup?

- ✅ Basic Next.js app structure
- ✅ UI components (once we build them)
- ❌ Authentication (requires Clerk)
- ❌ Data storage (requires Convex)
- ❌ User features (requires both)

---

## Next Steps After Setup

Once you have the app running:
1. The public page should load (even if empty)
2. You can sign in with Clerk
3. You can add recommendations (once we build the UI)
4. Data will be stored in Convex

---

## Need Help?

- **Clerk Docs:** [https://clerk.com/docs](https://clerk.com/docs)
- **Convex Docs:** [https://docs.convex.dev](https://docs.convex.dev)
- **Next.js Docs:** [https://nextjs.org/docs](https://nextjs.org/docs)

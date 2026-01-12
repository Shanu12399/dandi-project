# Quick Setup Guide - Fix the Error

## The Error You're Seeing

If you see "Error fetching APIs: {}" or similar, it means Supabase is not configured yet.

## Quick Fix (3 Steps)

### Step 1: Create `.env.local` file

In the `dandi` folder, create a file named `.env.local` (no extension, just `.env.local`)

### Step 2: Add Your Supabase Credentials

Open `.env.local` and add:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Where to find these:**
1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Select your project (or create one)
3. Go to **Settings** → **API**
4. Copy:
   - **Project URL** → paste as `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → paste as `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Step 3: Create the Database Table

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New query**
3. Copy and paste the entire contents of `supabase-schema.sql`
4. Click **Run**

### Step 4: Restart the Dev Server

1. Stop the current server (Ctrl+C)
2. Run: `npm run dev`
3. Refresh your browser

## Still Getting Errors?

- Make sure `.env.local` is in the `dandi` folder (same level as `package.json`)
- Make sure there are no extra spaces in the `.env.local` file
- Restart the dev server after creating/updating `.env.local`
- Check the browser console for more detailed error messages

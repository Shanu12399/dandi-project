# Supabase Setup Instructions

Follow these steps to connect your API Manager dashboard to Supabase:

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Fill in your project details:
   - Project name: `api-manager` (or any name you prefer)
   - Database password: Create a strong password (save it!)
   - Region: Choose the closest region to you
5. Click "Create new project" and wait for it to be set up

## 2. Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. You'll find:
   - **Project URL** (under "Project URL")
   - **anon/public key** (under "Project API keys" → "anon public")

## 3. Set Up Environment Variables

1. In your project root (`dandi` folder), create a file named `.env.local`
2. Add the following content:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

3. Replace `your_project_url_here` and `your_anon_key_here` with the values from step 2

## 4. Create the Database Table

1. In your Supabase project dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy and paste the entire contents of `supabase-schema.sql` file
4. Click "Run" to execute the SQL
5. You should see a success message

## 5. Verify the Table

1. Go to **Table Editor** in your Supabase dashboard
2. You should see a table named `apis`
3. The table should have the following columns:
   - `id` (uuid)
   - `name` (varchar)
   - `method` (varchar)
   - `endpoint` (text)
   - `description` (text)
   - `usage` (integer)
   - `key` (text)
   - `user_id` (uuid, nullable)
   - `created_at` (timestamp)
   - `updated_at` (timestamp)

## 6. Test the Connection

1. Restart your Next.js development server:
   ```bash
   npm run dev
   ```
2. Navigate to `http://localhost:3000/dashboard`
3. Try creating a new API - it should save to Supabase!
4. Check your Supabase **Table Editor** to see the new record

## Troubleshooting

### Error: "Supabase environment variables are not set"
- Make sure your `.env.local` file exists in the `dandi` folder
- Verify the variable names are exactly: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Restart your development server after creating/updating `.env.local`

### Error: "relation 'apis' does not exist"
- Make sure you ran the SQL schema in step 4
- Check that the table was created in the Table Editor

### Error: "new row violates row-level security policy"
- The default policy allows all operations, but if you see this error:
  1. Go to **Authentication** → **Policies** in Supabase
  2. Check the policies for the `apis` table
  3. Make sure the "Allow all operations" policy is active

## Security Notes

- The current setup uses a permissive RLS policy for development
- For production, you should:
  - Implement user authentication
  - Update RLS policies to restrict access based on `user_id`
  - Use service role key only on the server side (never expose it to the client)

## Next Steps

- Add user authentication with Supabase Auth
- Implement user-specific API management
- Add API usage tracking and rate limiting
- Set up real-time subscriptions for live updates

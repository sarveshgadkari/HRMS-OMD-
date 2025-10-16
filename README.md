
  # HR Management System Design

  This is a code bundle for HR Management System Design. The original project is available at https://www.figma.com/design/GvgBTd6QCypru7ioOhGC2F/HR-Management-System-Design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Supabase setup

  Create a `.env` file in the project root with the following variables (do not commit secrets):

  ```
  VITE_SUPABASE_URL=your-project-url
  VITE_SUPABASE_ANON_KEY=your-anon-key
  ```

  These are available in your Supabase project settings under API.

  Optional: create a `profiles` table to store user role and display info.

  ```sql
  create table if not exists public.profiles (
    id uuid primary key references auth.users on delete cascade,
    name text,
    role text check (role in ('employee','admin','hr')) default 'employee',
    position text,
    department text,
    updated_at timestamp with time zone default now()
  );

  alter table public.profiles enable row level security;

  create policy "Public profiles are viewable by authenticated users" on public.profiles for select to authenticated using (true);
  create policy "Users can insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
  create policy "Users can update own profile" on public.profiles for update to authenticated using (auth.uid() = id);
  ```

  Seed initial profile on sign-up using edge functions or client insert after signUp.
  
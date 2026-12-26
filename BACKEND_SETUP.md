# NexByte Studio — Free Backend Setup (Database Storage + Email Delivery)

Your website already supports **Supabase (Postgres database storage)** and **Formspree / Web3Forms (email delivery to `nexbytestudioz@gmail.com`)** simultaneously — no code changes required once you paste the keys into GitHub Secrets!

---

## Step 1: Set Up Permanent Database Storage with Supabase (Free)

1. Go to **https://supabase.com** and create a free account + free project (e.g., `nexbyte-studio`).
2. In your project dashboard, open **SQL Editor → New Query**.
3. Copy and paste the contents of **`supabase/schema.sql`** from this repo and click **Run**.
   - This creates the `public.enquiries` table with **Row Level Security** enabled so visitors can only **submit** enquiries (nobody can read or delete your leads using the public key).
4. Open **Project Settings → API** and copy:
   - **Project URL** (`https://xxxxxxxx.supabase.co`)
   - **anon / public key** (or publishable key)

---

## Step 2: Set Up Instant Email Alerts with Formspree (Free)

1. Go to **https://formspree.io** and sign up using **`nexbytestudioz@gmail.com`**.
2. Create a new form (e.g., `NexByte Studio Enquiries`).
3. Copy your **Form Endpoint URL** (looks like `https://formspree.io/f/xxxxxxxx`).

*(Alternative: instead of Formspree, you can create a free access key at **https://web3forms.com** using `nexbytestudioz@gmail.com`.)*

---

## Step 3: Add Keys to GitHub Repository Secrets

1. Open **https://github.com/NexaByte-studio/nexabyte-studio.github.io/settings/secrets/actions**
2. Click **New repository secret** and add whichever services you set up:
   - `VITE_SUPABASE_URL` → your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` → your Supabase anon/publishable key
   - `VITE_FORMSPREE_ENDPOINT` → your Formspree form URL
   - *(optional alternative to Formspree)* `VITE_WEB3FORMS_KEY` → your Web3Forms access key
3. Re-run the latest deployment workflow under **Actions → Deploy to GitHub Pages → Run workflow**.

That's it! As soon as the workflow finishes, your live contact form at **https://nexabyte-studio.github.io/#contact** automatically switches from *Direct enquiry mode* to **live submission mode** — storing every enquiry in Supabase Postgres and emailing `nexbytestudioz@gmail.com` instantly!

# Turning on SPECTRIX accounts (login + saved progress)

Everything is already built into the site. It stays **switched off** (no Sign-in buttons) until you do the steps below. About 15 minutes, free tier.

## 1. Create the Supabase project
1. Go to https://supabase.com -> New project (any name, pick the region closest to your users, e.g. Mumbai).
2. Open **SQL Editor -> New query**, paste all of `supabase/schema.sql`, press **Run**. This creates the `progress` table and the security rules.

## 2. Add the keys to the site
1. Supabase -> **Project Settings -> API**. Copy **Project URL** and the **anon / publishable** key.
2. Paste them into `public/spectrix-config.js`:
   ```js
   window.SPECTRIX_CONFIG = { supabaseUrl: 'https://xxxx.supabase.co', supabaseAnonKey: 'eyJ...' };
   ```
   The anon key is meant to be public. **Never** paste the `service_role` key anywhere in the site.

## 3. Tell Supabase your website address
Supabase -> **Authentication -> URL Configuration**
- **Site URL**: your live website, e.g. `https://spectrix.example.com`
- **Redirect URLs**: add `https://spectrix.example.com/profile.html` (and `http://localhost:5173/profile.html` for testing).

## 4. Email + password login
Supabase -> **Authentication -> Providers -> Email** is on by default. Keep **Confirm email** on (recommended).
Note: Supabase's built-in email sender allows only a few emails per hour. Before real launch, add your own SMTP under **Authentication -> Emails -> SMTP settings** (Brevo, Resend, Gmail SMTP, etc.).

## 5. Google login
1. https://console.cloud.google.com -> create a project -> **APIs & Services -> OAuth consent screen**. Add the app name SPECTRIX, your support email, and set
   - Privacy policy link: `https://YOUR-SITE/privacy.html`
   - Terms of service link: `https://YOUR-SITE/terms.html`
2. **Credentials -> Create credentials -> OAuth client ID -> Web application**. Under *Authorized redirect URIs* add: `https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback`
3. Copy the **Client ID** and **Client secret**.
4. Supabase -> **Authentication -> Providers -> Google** -> enable, paste both, Save.

## 6. Deploy and test
Publish the site, open it, press **Sign in** (top right), create an account, open a lab and press **Mark complete**, then open **/profile.html** to see your progress.

## How it works (for reference)
- `public/spectrix-cloud.js` is the account code (built from `cloud/cloud.ts` with `npm run build:cloud`; only rebuild if you edit that file).
- Progress is cached in the browser, so labs still work offline and for guests. When someone signs in, any progress they made as a guest is merged into their account.
- Pages: `/profile.html` (login + dashboard), `/terms.html`, `/privacy.html`.
- To delete one user's data: Supabase -> Authentication -> Users -> delete the user (their progress rows are removed automatically).
- Terms/Privacy pages are a drafted starting point, not legal advice. Have them reviewed, and check the governing-court line in `terms.html`.

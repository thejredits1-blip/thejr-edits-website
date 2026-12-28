# THEJR EDITS — Portfolio website

A responsive React + Vite portfolio using your uploaded THEJR EDITS logo and brand colors.

## Included
- Home, selected work, services, about and contact sections
- Clickable Instagram, WhatsApp and email links
- WhatsApp floating contact button
- Supabase project listing and inquiry storage (optional until configured)
- Netlify Function that sends contact-form notifications through Resend
- SQL schema and environment-variable template

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and fill in your Supabase values.
4. Run `npm run dev`.

The portfolio renders with sample project cards even before Supabase is configured. Replace these with your own images and project descriptions.

## Supabase setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy the Project URL and anon/public key into `.env`.
4. Add project rows in the `projects` table. Set `published` to true to show them. Upload cover images to Supabase Storage and put each public image URL in `cover_url`.

## Resend setup
1. Verify a domain you own in Resend.
2. Create an API key.
3. Set the Netlify environment variables:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` = `thejredits1@gmail.com`
   - `RESEND_FROM_EMAIL` = a sender address on your verified domain, e.g. `THEJR EDITS <contact@yourdomain.com>`

The contact form saves to Supabase when configured and sends an email through the Netlify Function. Email delivery will not work until the Resend domain and Netlify variables are configured.

## Deploy to Netlify
1. Push this folder to a GitHub repository.
2. In Netlify choose **Add new site → Import an existing project** and connect the repository.
3. Build command: `npm run build`; publish directory: `dist` (also configured in `netlify.toml`).
4. Add the environment variables above in Site configuration → Environment variables.
5. Deploy.

## Important links already wired
- Instagram: https://www.instagram.com/thejr_edits/
- WhatsApp: https://wa.me/96181705014
- Email: thejredits1@gmail.com

The WhatsApp link uses the Lebanon country code and the phone number you previously supplied. Confirm the number is correct before publishing.

## Before going live
- Replace the four sample project cards with final project images and copy.
- Confirm your WhatsApp number.
- Add your own domain and verify it in Resend.
- Add admin authentication and an admin UI before allowing browser-based project editing. For now, manage portfolio entries through Supabase.

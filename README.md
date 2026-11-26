# Alpha Fusion (Next.js)

```bash
npm install
npm run fetch-assets   # replaces placeholder artwork with the original full-size images
npm run dev
```

- Content: `lib/content.ts`
- Design tokens, buttons, glass cards, animations: `app/globals.css`
- Fonts: Syne (headings) + Manrope (body) via `next/font/google`
- Routes: `/`, `/approach`, `/about`, `/contact`, `/services/[slug]`

## Contact form (Hostinger SMTP)

1. Open `.env.local` and replace `your-mailbox-password` with the password of the
   `info@alphafusionltd.com` mailbox (Hostinger → Emails → Manage → ⋮ → Change password).
2. Restart `npm run dev`.
3. In production, add the same 5 variables in your hosting platform's environment settings.

If port 465 is blocked, set `SMTP_PORT=587`.
# new_alphafusion
# new_alphafusion
# alphafusion_001

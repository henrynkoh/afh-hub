# Quickstart (10 Minutes)

## 1) Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## 2) Verify quality

```bash
npm run lint
npm run build
```

## 3) Edit core page content

Update:

- `src/app/page.tsx` for all sections and listing cards
- `src/app/layout.tsx` for title/description metadata
- `src/app/globals.css` for shared styles

## 4) Replace business info

In `src/app/page.tsx`, update:

- Name, phone, email
- Brokerage details
- Legal/disclaimer text (if required by counsel/brokerage)
- Listing cards (price, address, status, source)

## 5) Hook up forms (optional but recommended)

Current forms are static only. Add:

- `src/app/api/contact/route.ts`
- `src/app/api/alerts/route.ts`

Then send leads to your CRM/email provider.

## 6) Deploy

Vercel (recommended):

1. Push code to GitHub
2. Import repo in Vercel
3. Deploy

## 7) Use ready marketing copy

Use files in `marketing/` for fast posting:

- `facebook-ads.md`
- `instagram-ads.md`
- `threads-posts.md`
- `blogger-post.md`
- `naver-blog-post.md`
- `tistory-post.md`
- `wordpress-post.md`
- `newsletter.md`
- `email-templates.md`

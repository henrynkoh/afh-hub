# AFH Hub Manual

## Purpose

AFH Hub is a specialized landing site for Washington AFH real estate workflows:

- Buyer lead generation
- Seller lead generation
- Rental/operator lead generation
- Education and compliance-forward messaging
- Listing showcase presentation

## Who should use this

- Real estate professionals focused on AFH/CHOW transactions
- Team members who update listings/content
- Marketing/admin staff managing campaigns and lead intake

## Core files

- `src/app/page.tsx`  
  Main content, sections, cards, forms, and footer legal text.
- `src/app/layout.tsx`  
  Site metadata for SEO and preview snippets.
- `src/app/globals.css`  
  Shared visual system and helper classes.
- `marketing/*.md`  
  Platform-specific ad and content copy.

## Daily operation checklist

1. Update listing card data in `src/app/page.tsx`
2. Review disclaimers for legal consistency
3. Run lint/build checks
4. Publish social/email posts from `marketing/`
5. Track incoming leads (once backend integration is enabled)

## Updating listing cards

Listing groups are typed arrays in `src/app/page.tsx`:

- `licensedListings`
- `potentialHomeListings`
- `soldListings`

For each listing, update:

- `price`
- `beds`, `baths`, `sqft`
- `address`, `cityStateZip`
- `status`
- `brokerage`
- `note` (optional)

## Updating service section copy

Services are managed in a `services` array in `src/app/page.tsx`.

Each block includes:

- `title`
- `intro`
- `bullets`
- `disclaimer`
- `ctas`

Keep language compliance-safe:

- Avoid guarantee language
- Keep licensing outcomes authority-dependent
- Preserve verification disclaimers

## Form operation

Current state: front-end only.

### To make forms functional

1. Add API routes:
   - `src/app/api/contact/route.ts`
   - `src/app/api/alerts/route.ts`
2. Validate payloads server-side (zod or custom checks)
3. Add anti-spam:
   - Honeypot
   - Rate limit
   - reCAPTCHA verify (server-side)
4. Send to email/CRM

## QA checklist before publishing

- `npm run lint` passes
- `npm run build` passes
- Mobile layout checked
- Footer/legal blocks present
- Contact details are correct
- Listing statuses updated

## Deployment

Recommended: Vercel.

Basic flow:

1. Push branch to Git provider
2. Import project in Vercel
3. Configure environment variables (for APIs/forms)
4. Deploy production

## Content governance

- Keep all service claims within real estate brokerage scope
- Avoid legal/tax/financial advice claims
- Ensure broker/MLS disclaimer requirements are visible
- Keep source data verifiable

## Troubleshooting

### App does not start

- Run `npm install`
- Confirm Node version is current LTS
- Retry `npm run dev`

### Build warnings about root/lockfiles

- If needed, set `turbopack.root` in `next.config.ts`
- Ensure lockfile strategy is consistent

### Styling not applied

- Confirm `globals.css` is imported in `layout.tsx`
- Check Tailwind classes for typos

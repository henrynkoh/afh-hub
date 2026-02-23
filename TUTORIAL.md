# AFH Hub Tutorial

This tutorial walks you through common real-world updates.

## Tutorial 1: Change contact information

1. Open `src/app/page.tsx`
2. Find the contact block near the bottom
3. Replace:
   - Name
   - Phone
   - Email
   - Brokerage line
4. Save and verify in browser

## Tutorial 2: Add a new active listing

1. In `src/app/page.tsx`, find `licensedListings`
2. Add a new object:

```ts
{
  price: "$999,000",
  beds: "6 BR",
  baths: "3 BA",
  sqft: "2,500 Sqft",
  address: "123 Main Street",
  cityStateZip: "Seattle, WA 98101",
  status: "Active",
  brokerage: "Northwest MLS / Example Brokerage",
}
```

3. Save and confirm card appears in the listing section

## Tutorial 3: Change hero CTA text

1. In `src/app/page.tsx`, find the hero section buttons
2. Update link text or href targets
3. Keep message action-focused and compliance-safe

## Tutorial 4: Update FAQ

1. In `src/app/page.tsx`, find the FAQ `<details>` blocks
2. Edit question/answer pairs
3. Keep answers short and factual

## Tutorial 5: Update legal disclaimer

1. In `src/app/page.tsx`, find footer disclaimer paragraphs
2. Replace wording to match current brokerage/legal requirements
3. Re-check for:
   - NWMLS wording
   - Verification language
   - No guarantee language

## Tutorial 6: Run quality checks

```bash
npm run lint
npm run build
```

If both pass, site is ready to publish.

## Tutorial 7: Publish a social post

1. Open a template from `marketing/` (example: `marketing/facebook-ads.md`)
2. Copy one ad/post variant
3. Replace:
   - Link URL
   - Contact line
   - City focus
4. Post and track leads

## Tutorial 8: Prepare email blast

1. Open `marketing/email-templates.md`
2. Pick the matching campaign type
3. Update:
   - Subject
   - Intro line
   - CTA link
   - Signature
4. Send through your email provider

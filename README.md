# AFH Hub

AFH Hub is a Next.js website for Adult Family Home (AFH) real estate services in Washington.  
It includes:

- Specialized service sections (buyers, sellers, investors, rentals, landlords)
- AFH and CHOW listing showcases
- AFH-potential and recently sold listing showcases
- Alert signup and contact forms
- Compliance-forward legal/disclaimer content

Primary source context for service/content scope:  
https://petru.withwre.com/afh-for-sale

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build and Validate

```bash
npm run lint
npm run build
npm run start
```

## Project Structure

- `src/app/page.tsx`: Main AFH landing page and all content sections
- `src/app/layout.tsx`: Metadata and root layout
- `src/app/globals.css`: Base styles and section utility classes
- `tasks/todo.md`: Build checklist and completion notes
- `marketing/`: Platform-specific ad and content copy

## Documentation

- `QUICKSTART.md`: 10-minute startup guide
- `MANUAL.md`: Full operating manual
- `TUTORIAL.md`: Step-by-step editing and publishing tutorial

## Notes on Forms

Current forms are front-end only (`<form>` with no backend handler yet).  
To enable lead capture:

1. Add API routes in `src/app/api/*`
2. Connect to email/CRM (Resend, Mailchimp, HubSpot, etc.)
3. Add server-side validation and anti-spam handling

## Compliance and Content Notes

- Licensing/CHOW/zoning outcomes are authority-determined and not guaranteed.
- Listing information should be independently verified.
- NWMLS and brokerage disclaimers are included in page footer content.

## Marketing Pack Included

The project now contains ready-to-use copy for:

- Facebook
- Instagram
- Threads
- Blogger
- Naver Blog
- Tistory
- WordPress
- Newsletter
- Email campaigns

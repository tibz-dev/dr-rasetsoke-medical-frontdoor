# Dr Rasetsoke Medical & Wellness Centre

A custom Angular 21 medical-practice website with an editorial visual direction and a modular standalone-component architecture.

## Local development

Requirements: Node.js compatible with Angular 21 and npm.

```bash
npm install
npm start
```

Create a production build with:

```bash
npm run build
```

## Structure

- `src/app/core/services` — shared content and application services.
- `src/app/shared/components` — site-wide header and footer.
- `src/app/pages` — route-level pages and homepage sections.
- `src/app/models` — strongly typed content models.
- `src/app/data` — content kept separately from presentation.

Each Angular component has separate TypeScript, HTML and SCSS files.

## Content integrity

Doctor profiles, qualifications, registration numbers, practice address, opening hours, contact details and service availability must be supplied and verified by the practice before publication. News is not fabricated, and health-journal content requires appropriate clinical review.

The patient portal is a placeholder only. No appointment booking or patient-data processing is implemented.

## Deployment

This project is being developed locally first. It is not connected to Vercel.

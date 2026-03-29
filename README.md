# AarnaFoundation_website

Aarna Foundation website built with Vite, React, and Netlify Functions.

## Local development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and fill in the required credentials.
3. Run `npm run dev` for the Vite app plus the Express API.

## Netlify deployment

This project is configured to deploy on Netlify with:

- static frontend output in `dist`
- serverless API endpoints in `netlify/functions`
- rewrites from `/api/*` to the matching Netlify Function
- SPA fallback through [`public/_redirects`](/Users/adios/Desktop/AarnaFoundation_website/public/_redirects)

Required Netlify environment variables:

- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_SPREADSHEET_ID`
- `EMAIL_USER`
- `EMAIL_PASS`
- `NOTIFICATION_EMAIL`

Optional:

- `VITE_API_URL`

If `VITE_API_URL` is left blank, the frontend will call the same Netlify site origin.

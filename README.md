# Full Stack Developer Portfolio

Modern dark-themed portfolio built with React, Vite, Tailwind CSS, and an Express backend for contact form submissions.

## Structure

- `client/` - React + Vite frontend
- `server/` - Node.js + Express API

## Setup

1. Install dependencies from the repository root:

```bash
npm install
```

2. Start both apps in development mode:

```bash
npm run dev
```

3. Open the frontend at `http://localhost:5173`.

The Vite dev server proxies `/api/*` requests to the Express server on port `5000`.

## Scripts

- `npm run dev` - start frontend and backend together
- `npm run build` - build the frontend for production
- `npm run start` - run the Express API

## Contact API

The frontend submits the contact form to `POST /api/contact`. Submissions are validated and appended to `server/data/contact-submissions.json`.
"# Dental-Clinic-full-stack-website" 
"# Dental-Clinic-full-stack-website" 

# Dubly — one-page video dubbing website

A simple, responsive, static website inspired by AI video-dubbing tools. It is designed to deploy directly from GitHub to Vercel without a build step or database.

## What works without a backend

- One-page responsive website
- Video file selection and local preview
- Video URL field
- Source and target language selectors
- Voice style and output format selectors
- Mobile-friendly layout

## Important: AI dubbing is not included

This is a free-hosted frontend starter, not a free AI video-processing service. Actual transcription, translation, voice generation, video rendering and downloadable output require a separate backend/worker and usually an AI provider. The page does not pretend to generate a dubbed video when no backend is configured.

To connect a backend later, edit `config.js` and set `DUB_API_URL` to your HTTPS API endpoint. The endpoint must accept the request described in `config.js` and return JSON. Do not put private API keys in frontend files.

## Deploy to Vercel (free)

1. Create a new **public** or private GitHub repository and upload all files in this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import your GitHub repository.
4. Framework preset: **Other**. Build command: leave blank. Output directory: `.` (or leave Vercel's static defaults if it detects the static site).
5. Click **Deploy**.

You can also deploy by importing the repository at https://vercel.com/new.

## Run locally

Open `index.html` in a browser. For a local web server, run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Files

- `index.html` — page structure
- `style.css` — responsive styling
- `script.js` — upload preview and optional API request
- `config.js` — optional backend endpoint
- `vercel.json` — static deployment configuration

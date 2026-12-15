# Roshni Ranjan — Portfolio

A resume-based portfolio site with a subtle 3D particle background and an
embedded AI "interview copilot" chatbot that only answers questions about
your resume (experience, projects, skills, education, certifications).

```
portfolio-site/
├── frontend/          React + Vite + Tailwind + Three.js
├── backend/            Express server that talks to Google Gemini (gemini-3.5-flash-lite)
└── resume-data.json    Source copy of your resume data (see below)
```

## 1. Open in VS Code

Unzip the project, then in VS Code: **File → Open Folder…** and select
`portfolio-site`. Open a terminal in VS Code (`` Ctrl+` ``) for the steps below.

## 2. Set up the backend (chatbot)

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and paste in your Google API key (get one for free at
https://aistudio.google.com/apikey):

```
GOOGLE_API_KEY=AIza...
```

Then start the backend:

```bash
npm run start
```

You should see `Interview copilot backend running on http://localhost:5174`.
Leave this terminal running.

## 3. Set up the frontend

Open a **second** terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Open it in
your browser — the frontend automatically proxies `/api/chat` requests to
the backend on port 5174, so both need to be running.

## 4. Editing your resume content

All resume text lives in one place per side:

- `frontend/src/data/resume.json` — what's shown on the page
- `backend/data/resume.json` — what the chatbot knows

They start out identical. If you update your experience, projects, or
skills, **update both files** so the chatbot stays accurate to what's on
the page. (`resume-data.json` at the project root is just the original
copy both were seeded from — you don't need to edit it.)

## 5. Your photo

Your photo is `frontend/public/photo.jpg`, shown as a circle in the hero
section. To change it, replace that file and keep the same name. If the face
isn't centred in the circle, adjust `objectPosition` in
`frontend/src/components/Hero.jsx`.

## 6. Going live (free, one service on Render)

The backend also serves the built website, so the whole site deploys as one
service and the chatbot works without extra setup.

1. Put this `portfolio-site` folder in a GitHub repository. `.env` is
   git-ignored, so your API key is never uploaded.
2. On https://render.com choose **New + → Web Service** and pick the repo.
3. Settings:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Instance type:** Free
4. Under **Environment**, add `GOOGLE_API_KEY` with your key.
5. Click **Deploy**. When it finishes you get a URL such as
   `https://roshni-portfolio.onrender.com`. Use that link in your applications.

Free Render services sleep after about 15 minutes without visitors, so the
first visit after that takes about 30–60 seconds to load.

To test the production build locally, run `npm run build` and then `npm start`
in `portfolio-site`, and open http://localhost:5174.

## Notes

- The chatbot is intentionally restricted: its system prompt (in
  `backend/server.js`) instructs it to answer only from your resume data
  and to redirect anything off-topic — no general-purpose chatbot behavior.
- Colors, fonts, and layout tokens live in `frontend/src/index.css` if you
  want to adjust the look.
- Motion (the particle field, smooth scroll) respects `prefers-reduced-motion`.

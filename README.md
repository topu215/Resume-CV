# CV Maker (MERN)

A full-stack CV/Resume Maker built with **MongoDB, Express, React (Vite), and Node.js**. Includes JWT auth, three professional templates, live preview, and PDF export.

## Features

- Multi-step CV builder (Personal → Experience → Education → Skills → Projects → Certifications)
- Live preview that updates as you type
- Three CV templates: **Classic**, **Modern**, **Minimal**
- Download CV as PDF (`html2canvas` + `jsPDF`)
- Save CVs to MongoDB; load and continue editing
- JWT-based authentication (register / login)
- Fully responsive — tabs swap form/preview on mobile
- Tailwind CSS, no external UI component libraries

## Project Structure

```
cv-maker/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── FormSections/   # PersonalInfo, WorkExperience, Education, Skills, Projects, Certifications
│       │   ├── templates/      # TemplateClassic, TemplateModern, TemplateMinimal
│       │   ├── Navbar.jsx
│       │   ├── TemplateSelector.jsx
│       │   └── CVPreview.jsx
│       ├── pages/          # Home, Builder, Login, Register
│       ├── context/        # CVContext, AuthContext
│       ├── utils/          # api.js, downloadPDF.js
│       └── App.jsx
├── server/                 # Express backend
│   ├── config/db.js
│   ├── models/             # User.js, CV.js
│   ├── controllers/        # authController.js, cvController.js
│   ├── routes/             # auth.js, cv.js
│   ├── middleware/authMiddleware.js
│   └── server.js
├── .env
└── package.json
```

## Setup

### 1. Install dependencies

```bash
# root (server + concurrently)
npm install

# client
cd client && npm install
```

### 2. Configure environment

Edit `.env` at the project root:

```
MONGO_URI=mongodb://127.0.0.1:27017/cv_maker
JWT_SECRET=replace_this_with_a_long_random_secret_string
PORT=5000
```

### 3. Run in development

```bash
npm run dev
```

This uses `concurrently` to start:

- API at `http://localhost:5000`
- Vite dev server at `http://localhost:5173` (proxies `/api` to the server)

### 4. Production build

```bash
npm run build      # builds client into client/dist
npm start          # server.js serves API + static client
```

## API Endpoints

| Method | Path                  | Auth | Description               |
| ------ | --------------------- | ---- | ------------------------- |
| POST   | `/api/auth/register`  | No   | Register a new user       |
| POST   | `/api/auth/login`     | No   | Login, returns JWT        |
| GET    | `/api/auth/me`        | Yes  | Current user info         |
| GET    | `/api/cv`             | Yes  | List my saved CVs         |
| POST   | `/api/cv`             | Yes  | Create/save a CV          |
| PUT    | `/api/cv/:id`         | Yes  | Update a CV               |
| DELETE | `/api/cv/:id`         | Yes  | Delete a CV               |

## Tech Stack

- **Frontend:** React 18 (Vite), Tailwind CSS, React Router v6, axios, html2canvas + jsPDF, react-hot-toast
- **Backend:** Node.js, Express 4, Mongoose 8, JWT, bcryptjs
- **Tooling:** concurrently, nodemon, PostCSS

## Deployment (Vercel + Render)

### 1. Database — MongoDB Atlas (free)

1. Create a free M0 cluster at https://www.mongodb.com/cloud/atlas
2. Add a database user and whitelist IP `0.0.0.0/0`
3. Copy the connection string → `MONGO_URI`

### 2. Backend — Render

**Option A: One-click Blueprint**

1. Push `render.yaml` (already included) to GitHub
2. In Render dashboard → **New +** → **Blueprint** → connect the repo
3. Render reads `render.yaml` and provisions the `cv-maker-api` web service
4. In the service's **Environment** tab, set:
   - `MONGO_URI` = your Atlas connection string
   - `CORS_ORIGIN` = your Vercel frontend URL (e.g. `https://cv-maker.vercel.app`)
5. Copy the Render URL once deployed (e.g. `https://cv-maker-api.onrender.com`)

**Option B: Manual**

- **Root Directory:** `.` (repo root)
- **Build Command:** `npm install`
- **Start Command:** `node server/server.js`
- **Plan:** Free
- **Health Check Path:** `/api/health`
- Add the same env vars as above

> Render free tier spins down after ~15 min of inactivity. The first request after sleep takes ~30s.

### 3. Frontend — Vercel

1. Go to https://vercel.com → **Add New Project** → import the repo
2. **Root Directory:** set to `client`
3. **Framework Preset:** Vite (auto-detected)
4. **Build Command:** `npm run build` (default)
5. **Output Directory:** `dist` (default)
6. Add environment variable:
   - `VITE_API_URL` = `https://cv-maker-api.onrender.com` (your Render URL, no trailing slash)
7. Deploy

After Vercel is live, go back to Render and update `CORS_ORIGIN` to your Vercel URL, then redeploy.

### Local production test

```bash
npm install
cd client && npm install && npm run build && cd ..
npm start            # http://localhost:5000  (serves API + built client)
```
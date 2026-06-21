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
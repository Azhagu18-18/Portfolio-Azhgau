# Azhagumalai Krishnan — Portfolio Website

A dark, editorial, 3D-animated full-stack developer portfolio built with **React (Vite)**, **Three.js / React Three Fiber**, **Framer Motion**, **react-icons**, and a **Node.js + Express** contact API powered by **Nodemailer**.

## Features

- **Design System**: High-impact **Midnight Velvet, Royal Indigo & Cyan Glow** palette (`#090B14` background, `#121629` surface, `#F1F5FF` text, `#9BA4C4` muted, `#7C5CFC` primary accent, `#22D3EE` secondary accent) with glass cards, thin borders, wide `1420px` editorial container, and generous spacing.
- **Typography**: **Lora** for headings and **Montserrat** for body text, navigation, and buttons (via Google Fonts).
- **Single Source of Truth**: Edit all personal details, skills, experience, projects, education, and links in [`client/src/data/portfolio.js`](client/src/data/portfolio.js).
- **Lazy-Loaded 3D Hero**: Slowly rotating wireframe icosahedron core surrounded by orbiting `react-icons/si` tech logos and a soft mouse-reactive particle field.
  - Lazy-loaded via `React.lazy` + `Suspense`.
  - Fewer particles and orbiting icons on mobile viewports.
  - Static CSS/icon fallback when WebGL is unavailable or if the WebGL context is lost.
  - Respects `prefers-reduced-motion`.
- **Calm, Focused Motion**: Scroll progress indicator, subtle fade-and-slide section reveals, 3D tilt hover effect on project cards, and smooth mobile drawer transitions.
- **Icons**: Strictly `react-icons` (`si` set for tech logos, `FaLinkedin` for LinkedIn, and `fa`/`fi`/`vsc` icons for UI/VS Code). No emojis or hand-drawn SVG icons.
- **Contact Backend**: Dedicated Express API with client + server validation, rate limiting (5 requests / 15 min / IP), honeypot spam protection, Helmet security headers, strict CORS allow-list, and safe HTML escaping in outgoing emails.
- **Accessibility & SEO**: Skip-to-content link, keyboard navigation (`Escape` closes the mobile menu), ARIA labels, visible focus outlines, semantic landmarks, meta tags, and Open Graph metadata.

## Folder Structure

```text
Portfolio/
├── .gitignore
├── README.md
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/                 # Place your sanitized resume.pdf here
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── data/
│       │   └── portfolio.js    # Edit all portfolio content here
│       ├── hooks/
│       │   └── useMediaPreferences.js
│       ├── styles/
│       │   └── global.css
│       └── components/
│           ├── About.jsx
│           ├── Contact.jsx
│           ├── Education.jsx
│           ├── Experience.jsx
│           ├── Footer.jsx
│           ├── Hero.jsx
│           ├── HeroFallback.jsx
│           ├── HeroScene.jsx
│           ├── Navbar.jsx
│           ├── Projects.jsx
│           ├── ScrollProgress.jsx
│           ├── SectionReveal.jsx
│           ├── Skills.jsx
│           └── TechIcon.jsx
└── server/
    ├── .env.example
    ├── index.js
    └── package.json
```

## Intentionally Omitted / Items to Add Later

No projects, metrics, dates, testimonials, clients, or URLs were invented. The following elements are currently hidden or awaiting your files:

- **Resume PDF**: A combined, single-page, ATS-friendly master resume generated from your 5 role-specific resumes (with no private phone number included) is ready at `client/public/resume.pdf` and served by the **Download Resume** button. Replace it anytime if you want a custom version.
- **GitHub Profile URL**: Not yet provided, so the GitHub link is omitted from the navbar, contact section, and footer.
- **Project Live Demo & Repository Links**: Not yet provided, so project cards display descriptions and tech tags cleanly without empty or dead link buttons.
- **Project Screenshots**: Not yet provided; cards are designed intentionally as typography-first glass panels.
- **Phone Number**: Excluded intentionally for privacy.

## Local Development

### Prerequisites

- Node.js 18+ (tested with Node 24)
- npm 9+

### 1. Install Dependencies

```bash
cd client && npm install
cd ../server && npm install
```

### 2. Configure Backend Environment

Copy `server/.env.example` to `server/.env` and fill in your SMTP credentials:

```bash
cp server/.env.example server/.env
```

For Gmail, enable 2-Step Verification and generate an **App Password** to use as `SMTP_PASS`. Never commit `server/.env` to Git.

### 3. Run Both Servers

Terminal 1 — Contact API (`http://localhost:5000`):

```bash
cd server
npm run dev
```

Terminal 2 — React Frontend (`http://localhost:5173`):

```bash
cd client
npm run dev
```

Vite proxies `/api/*` requests to `http://localhost:5000` automatically during local development.

### 4. Production Build

```bash
cd client
npm run build
npm run preview
```

## Deployment Guide

### Frontend (`client/`) — Vercel or Netlify

- **Framework Preset**: Vite
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variable**:
  - `VITE_API_URL` = your deployed backend URL (e.g. `https://your-portfolio-api.onrender.com`) — omit trailing slash.

### Backend (`server/`) — Render or Railway

- **Root Directory**: `server`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Health Check Path**: `/api/health`
- **Environment Variables**:
  - `PORT` (provided automatically by host, or `5000`)
  - `ALLOWED_ORIGIN` = your live frontend URL (e.g. `https://your-portfolio.vercel.app`) — comma-separate multiple origins if needed
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
  - `CONTACT_TO` = `malaiazhagu750@gmail.com`
  - `CONTACT_FROM` = sender address matching your SMTP provider

After deploying both, update `ALLOWED_ORIGIN` on the backend with the exact frontend URL and redeploy if necessary.

## Security Checklist

- `server/.env` and `client/.env` are excluded via `.gitignore`.
- No secrets or phone numbers are committed anywhere in the repository.
- Contact endpoint enforces input validation, rate limiting, a honeypot field, Helmet headers, CORS restrictions, and HTML escaping.

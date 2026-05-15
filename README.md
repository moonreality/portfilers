# ◈ Animated Developer Portfolio — v2

A **production-grade animated portfolio** built with React + Vite, Node.js, Express, and MongoDB.
Premium glassmorphism UI · Framer Motion animations · Full Admin Dashboard · Rating system · Nodemailer contact.

---

## ✦ Feature Matrix

| Feature | Status |
|---|---|
| Hero page with typewriter + parallax | ✅ |
| About page with bio + animated timeline | ✅ |
| Skills page with scroll-animated progress bars | ✅ |
| Projects page with search + 3-way sort + rating | ✅ |
| Contact form → Gmail via Nodemailer | ✅ |
| **Admin Dashboard** (password-gated) | ✅ |
| ↳ Add / Edit / Delete projects | ✅ |
| ↳ View all page ratings + bar chart | ✅ |
| ↳ Read all contact messages | ✅ |
| Page rating popup (auto-shown, skippable) | ✅ |
| Dark / Light mode (persisted in localStorage) | ✅ |
| Animated custom cursor | ✅ |
| Back-to-top button | ✅ |
| Skeleton loaders | ✅ |
| Toast notifications | ✅ |
| Rate limiting (express-rate-limit) | ✅ |
| Session-persisted admin login (sessionStorage) | ✅ |
| Full SEO meta tags (OG + Twitter) | ✅ |
| Mobile-first responsive design | ✅ |
| Grain overlay + ambient orbs | ✅ |

---

## 📁 Project Structure

```
portfolio/
├── client/                         # React 18 + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Sticky nav, animated active indicator, hamburger
│   │   │   ├── Loader.jsx           # Full-screen progress loader
│   │   │   ├── PageWrapper.jsx      # Framer Motion page transition HOC
│   │   │   ├── RatingPopup.jsx      # Auto-shown page rating (12 s delay)
│   │   │   ├── BackToTop.jsx        # Floating scroll-to-top button
│   │   │   ├── AnimatedCursor.jsx   # Custom cursor with spring physics
│   │   │   ├── AddProjectModal.jsx  # Password gate → Add form (legacy)
│   │   │   ├── EditProjectModal.jsx # Edit existing project
│   │   │   └── ConfirmModal.jsx     # Delete confirmation dialog
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Admin.jsx            # Full admin dashboard (3 tabs)
│   │   ├── config.js                # ← EDIT THIS to personalize
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html                   # SEO meta tags
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── server/                         # Node.js + Express backend
    ├── models/
    │   ├── Project.js
    │   ├── Rating.js
    │   └── Message.js
    ├── routes/
    │   ├── projects.js              # GET, POST, PUT (edit), PUT/:id/rate, DELETE
    │   ├── ratings.js               # GET all, GET/:page, POST
    │   └── messages.js              # POST (send email), GET (admin)
    ├── index.js                     # Rate limiting + Express setup
    ├── .env.example
    └── package.json
```

---

## 🚀 Setup in 4 Steps

### 1. Install

```bash
cd portfolio
npm run install:all
```

### 2. Configure `.env`

```bash
cp server/.env.example server/.env
# Edit server/.env:
```

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
EMAIL_USER=your.gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
RECEIVER_EMAIL=detmoon.123@gmail.com
ADMIN_PASSWORD=meanew
CLIENT_URL=http://localhost:5173
```

**Gmail App Password** → [myaccount.google.com/security](https://myaccount.google.com/security) → 2FA → App Passwords → Mail → Copy

### 3. Seed demo data (optional)

```bash
node seed.js
```

### 4. Run

```bash
npm run dev
# Frontend → http://localhost:5173
# Backend  → http://localhost:5000
```

---

## 🔐 Admin Dashboard

Navigate to **`/admin`** or click "Admin" in the navbar.

**Default password**: `meanew` (change via `ADMIN_PASSWORD` in `.env`)

### Dashboard tabs:
| Tab | Features |
|---|---|
| **Projects** | Add · Edit · Delete · live preview |
| **Ratings** | Page rating averages · vote counts · bar chart |
| **Messages** | Read all contact submissions · expandable view |

Admin session is kept in `sessionStorage` (cleared on tab close).

---

## 🌐 API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/projects` | — | List all projects |
| `POST` | `/api/projects` | password | Create project |
| `PUT` | `/api/projects/:id` | password | **Edit project** |
| `PUT` | `/api/projects/:id/rate` | — | Rate project (1–5) |
| `DELETE` | `/api/projects/:id` | password | Delete project |
| `GET` | `/api/ratings` | — | All page rating summaries |
| `GET` | `/api/ratings/:page` | — | One page's rating |
| `POST` | `/api/ratings` | — | Submit page rating |
| `POST` | `/api/messages` | — | Send contact message |
| `GET` | `/api/messages` | ?password= | Read all messages (admin) |
| `GET` | `/api/health` | — | Health check |

---

## 🚢 Deployment

### Frontend → Vercel

```bash
cd client && npm run build
# Push to GitHub → import on vercel.com
# Set env: VITE_API_URL=https://your-api.onrender.com
```

### Backend → Render / Railway

1. Create new Web Service
2. Set root: `server/`
3. Build: `npm install`
4. Start: `node index.js`
5. Add all `.env` variables in the dashboard

### Database → MongoDB Atlas

1. Create free cluster at cloud.mongodb.com
2. Get connection string
3. Set `MONGODB_URI=mongodb+srv://...` in env

---

## 🎨 Customization

| What | Where |
|---|---|
| Name, bio, skills, social links | `client/src/config.js` |
| Color palette | `client/src/index.css` → `:root` / `html.light` |
| Fonts | `client/index.html` Google Fonts link |
| Admin password | `server/.env` → `ADMIN_PASSWORD` |
| Rating popup delay | `RatingPopup.jsx` → `DELAY_MS` |

---

Made with ◈ — zero shortcuts.

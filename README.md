# 🌿 GreenTrack — AI-Powered Carbon Footprint Tracker

A premium, fully responsive React + Vite + Tailwind CSS application for tracking, analyzing, and reducing your carbon footprint.

## ✨ Features

- **JWT Authentication** — register/login with token-based sessions (mock JWT signer/verifier included for local/demo use)
- **Smart Dashboard** — key stats, 14-day trend, category breakdown, active goals, AI tips
- **Carbon Footprint Calculator** — automatic CO₂e calculation across 5 categories
- **Tracking Categories** — Transport, Electricity, Water, Waste, Food (each with multiple activity types & real-world emission factors)
- **AI-Powered Sustainability Tips** — dynamically generated based on your highest-impact categories
- **Analytics** — Daily / Weekly / Monthly / Yearly views with Line, Bar, and Pie charts (Recharts)
- **Carbon Score & Eco Level** — 0–100 score with tiered levels (Eco Champion, Green Guardian, etc.)
- **Reduction Goals** — create, track and complete custom CO₂ reduction goals
- **Achievement Badges & Rewards** — 10 unlockable badges based on activity, streaks, and score
- **Emission History** — full CRUD, search, category filter, and sorting
- **Profile Management** — edit info, notification preferences, account stats
- **Notifications & Reminders** — in-app notification center with read/unread state
- **Export Reports** — download PDF (formatted report) or CSV (raw data)
- **Admin Dashboard** — view all users, platform-wide analytics, per-user emissions
- **Dark Mode** — full light/dark theme support
- **Fully Responsive** — mobile, tablet, and desktop layouts

## 🧱 Tech Stack

- **React 18** + **Vite** — fast dev/build tooling
- **Tailwind CSS** — utility-first styling with a custom eco-green theme
- **React Router v6** — client-side routing & protected routes
- **Recharts** — interactive Pie / Bar / Line charts
- **jsPDF + jspdf-autotable** — PDF report generation
- **lucide-react** — icon set

## 🔐 About Authentication (Important)

This project ships as a **frontend-only** implementation so it runs immediately with `npm install && npm run dev` — no backend required. Auth, entries, goals, badges, and notifications are persisted in **browser localStorage**, and a lightweight mock JWT (header.payload.signature, base64-encoded, with expiry) is generated client-side in `src/utils/fakeJwt.js`.

**Demo login:**
```
Email:    demo@greentrack.io
Password: demo1234
```
**Admin login:**
```
Email:    admin@greentrack.io
Password: admin123
```

### 🔌 Connecting a Real Spring Boot + MySQL Backend

To go from mock/local to a production Spring Boot + MySQL backend:

1. **Auth** — Replace `src/context/AuthContext.jsx` calls (`login`, `register`) with `fetch`/`axios` calls to your Spring Boot endpoints (e.g. `POST /api/auth/login`, `POST /api/auth/register`) that return a real JWT signed with a server-side secret (e.g. via `io.jsonwebtoken` / Spring Security).
2. **Entries/Goals/Notifications/Badges** — Replace the localStorage read/writes in `src/context/DataContext.jsx` with REST calls to endpoints such as:
   - `GET/POST/PUT/DELETE /api/entries`
   - `GET/POST/PUT/DELETE /api/goals`
   - `GET /api/notifications`, `PATCH /api/notifications/:id/read`
   - `GET /api/badges`
3. **Attach the JWT** — Add an `Authorization: Bearer <token>` header via an axios interceptor or fetch wrapper, reading the token from `localStorage`.
4. **MySQL schema suggestion**: `users`, `entries` (category, mode, quantity, co2, date, note, user_id), `goals`, `notifications`, `badges_earned`.
5. **Admin endpoints** — `GET /api/admin/users`, `GET /api/admin/analytics` for the Admin Dashboard.

The component structure and data shape were designed so this swap only touches the two context files — no page/component changes needed.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
  components/     Layout, Sidebar, Topbar, Modal, StatCard, EmptyState, ProtectedRoute
  context/        AuthContext, DataContext, ThemeContext
  pages/          Landing, Login, Register, Dashboard, Tracker, History,
                  Analytics, Goals, Badges, Profile, Notifications,
                  Reports, Admin, NotFound
  utils/          carbon.js (emission factors + scoring), badges.js,
                  exportUtils.js (PDF/CSV), fakeJwt.js, seedData.js
```

## 🎨 Design

Premium eco-inspired palette (custom `eco` green scale in `tailwind.config.js`), soft shadows, rounded-2xl cards, smooth transitions, and full dark mode — built to feel like a polished SaaS product.

---

Built with 💚 for a more sustainable planet.

# 🎬 CineVerdex — Full-Stack Movie Platform

**Black & Gold Cinematic Web Application**  
Built with: **MySQL 8.0 · Node.js / Express · Vanilla JS + HTML/CSS**

---

## 📁 Project Structure

```
cineverdex/
├── database/
│   └── schema.sql              ← Run this first in MySQL Workbench
├── backend/
│   ├── server.js               ← Main Express server
│   ├── db.js                   ← MySQL connection pool
│   ├── .env                    ← YOUR config (edit this)
│   ├── package.json
│   ├── middleware/
│   │   └── auth.js             ← JWT guard
│   ├── routes/
│   │   ├── auth.js             ← Login / Register
│   │   ├── movies.js           ← Movies CRUD
│   │   ├── tvshows.js          ← TV Shows CRUD
│   │   ├── reviews.js          ← Reviews
│   │   ├── watchlist.js        ← Watchlist management
│   │   ├── notifications.js    ← User notifications
│   │   ├── recommendations.js  ← Daily recommendations
│   │   ├── users.js            ← Profile & interests
│   │   └── admin.js            ← Admin dashboard API
│   └── cron/
│       └── dailyRecommendations.js  ← Runs at 08:00 UTC daily
└── frontend/
    ├── index.html              ← Homepage (hero + trending)
    ├── movies.html             ← Browse & filter movies
    ├── movie-detail.html       ← Full movie page + reviews
    ├── tvshows.html            ← Browse TV shows
    ├── show-detail.html        ← Full show page
    ├── watchlist.html          ← Personal watchlist
    ├── profile.html            ← User profile & achievements
    ├── login.html              ← Sign in (user + admin tabs)
    ├── register.html           ← Multi-step registration
    ├── css/
    │   └── styles.css          ← Black & gold theme
    ├── js/
    │   └── api.js              ← All API calls + helpers
    └── admin/
        ├── dashboard.html      ← Admin stats overview
        ├── movies.html         ← Manage movies (CRUD)
        ├── tvshows.html        ← Manage TV shows (CRUD)
        ├── users.html          ← Manage users (ban/suspend)
        ├── actors.html         ← Manage actors
        ├── directors.html      ← Manage directors
        └── genres.html         ← Manage genres
```

---

## ⚡ Quick Setup (5 Steps)

### Step 1 — Database Setup (MySQL Workbench 8.0)

1. Open **MySQL Workbench 8.0**
2. Connect to your local MySQL server
3. Click **File → Open SQL Script**
4. Select `cineverdex/database/schema.sql`
5. Press **⚡ Execute** (the lightning bolt) or `Ctrl+Shift+Enter`
6. Wait for "12 movies, 6 TV shows, 10 actors, 8 directors, 20 genres" seed data to load
7. Verify: you should see `cineverdex` in the schema panel on the left

> ✅ The schema creates all tables, indexes, and seeds sample data automatically.

---

### Step 2 — Configure the Backend

1. Open `cineverdex/backend/.env` in VS Code
2. Edit **only** `DB_PASSWORD` to match your MySQL root password:

```env
DB_PASSWORD=your_mysql_root_password_here
```

> Leave everything else as-is for local development.  
> If your MySQL user isn't `root`, also update `DB_USER`.

---

### Step 3 — Install & Start the Backend

Open a **terminal** in VS Code (`Ctrl+`` ` ``):

```bash
# Navigate to the backend folder
cd cineverdex/backend

# Install all dependencies (first time only)
npm install

# Start the development server
npm run dev
```

You should see:
```
✅  MySQL connected — database: cineverdex
🎬  CineVerdex API running on http://localhost:5000
📅  Daily recommendations cron scheduled at 08:00 UTC
```

> **Keep this terminal open** — the backend must stay running.

---

### Step 4 — Start the Frontend (VS Code Live Server)

1. Install the **Live Server** extension in VS Code  
   *(Extensions → search "Live Server" by Ritwick Dey → Install)*

2. Right-click `cineverdex/frontend/index.html`

3. Select **"Open with Live Server"**

4. Your browser opens at `http://127.0.0.1:5500/frontend/index.html`

> **Important:** The frontend must run on `http://127.0.0.1:5500`  
> (this matches the `CORS_ORIGIN` in `.env`)

---

### Step 5 — Log In & Explore

**User Account (demo):**
| Field    | Value               |
|----------|---------------------|
| Email    | `john@example.com`  |
| Password | `Password@123`      |

**Admin Account:**
| Field    | Value                    |
|----------|--------------------------|
| Email    | `admin@cineverdex.com`   |
| Password | `Admin@123`              |

Go to `http://127.0.0.1:5500/frontend/login.html` and sign in.

---

## 🎯 Features Overview

### 👤 User Features
| Feature | Description |
|---------|-------------|
| 🔐 Registration | 3-step wizard with genre interests |
| 🏠 Homepage | Hero slideshow, trending, daily pick, genre filter |
| 🎬 Movies | Full grid with search, genre, year, sort, pagination |
| 📺 TV Shows | Same as movies, with season/episode info |
| 📋 Watchlist | Add/remove, status tracking (Planning/Watching/Completed/Dropped) |
| ✍️ Reviews | Star rating + written review + spoiler warning |
| 🌟 Daily Recommendation | Personalised movie pick sent every morning at 08:00 |
| 🔔 Notifications | Bell icon, unread count, mark-as-read panel |
| 🏆 Achievements | Earn badges for watching, reviewing, completing series |
| 🎭 Genre Interests | Picks that drive the recommendation engine |
| 👤 Profile | Bio, stats, achievements, settings |

### ⚙️ Admin Features
| Feature | Description |
|---------|-------------|
| 📊 Dashboard | Live stats, animated counts, top movies, recent users |
| 🎬 Movies | Full CRUD: add, edit, delete with genre/director/actor linking |
| 📺 TV Shows | Full CRUD with season/episode management |
| 👥 Users | View all users, activate/suspend/ban accounts |
| 🎭 Actors | Add & view all cast members |
| 🎥 Directors | Add & view all directors |
| 🏷️ Genres | Add custom genres |
| 📢 Broadcast | Send notification to ALL active users instantly |

---

## 🕐 Daily Recommendation System

The cron job runs automatically at **08:00 UTC every day**:

1. Fetches all active users
2. For each user, picks a top-rated movie matching their genre interests
3. Movies already in their "completed" or "watching" watchlist are excluded
4. Inserts a `recommendations` record + a `notifications` record
5. The notification appears in the 🔔 bell icon on the navbar

**To test immediately** (without waiting for 08:00), call this in a Node REPL:
```bash
cd cineverdex/backend
node -e "require('./cron/dailyRecommendations').runDailyRecommendations()"
```

---

## 🛠️ API Endpoints Reference

### Auth
```
POST /api/auth/register        Register new user
POST /api/auth/login           User login
POST /api/auth/admin/login     Admin login
```

### Movies
```
GET  /api/movies               List (search, genre, sort, page)
GET  /api/movies/trending      Top 10 by votes
GET  /api/movies/featured      Top 5 by rating ≥ 4.5
GET  /api/movies/:id           Full detail (actors, reviews, platforms)
POST /api/movies               Add movie [ADMIN]
PUT  /api/movies/:id           Update movie [ADMIN]
DEL  /api/movies/:id           Delete movie [ADMIN]
```

### TV Shows
```
GET  /api/tvshows              List with filters
GET  /api/tvshows/:id          Full detail + reviews
POST /api/tvshows              Add show [ADMIN]
PUT  /api/tvshows/:id          Update [ADMIN]
DEL  /api/tvshows/:id          Delete [ADMIN]
```

### User (Auth required)
```
GET  /api/users/profile        Get own profile + achievements + stats
PUT  /api/users/profile        Update profile
POST /api/users/interests      Save genre interests
```

### Watchlist (Auth required)
```
GET  /api/watchlist            Get user's watchlist
POST /api/watchlist            Add to watchlist
PATCH /api/watchlist/:id       Update watch_status
DEL  /api/watchlist/:id        Remove item
```

### Reviews (Auth required)
```
POST /api/reviews              Submit review (rating + text)
DEL  /api/reviews/:id          Delete own review
```

### Notifications (Auth required)
```
GET  /api/notifications        Get all + unread count
PATCH /api/notifications/read-all   Mark all read
PATCH /api/notifications/:id/read   Mark one read
```

### Recommendations (Auth required)
```
GET  /api/recommendations       All past recommendations
GET  /api/recommendations/daily  Today's recommendation
```

### Admin (Admin JWT required)
```
GET  /api/admin/stats           Dashboard stats
GET  /api/admin/users           All users (paginated)
PATCH /api/admin/users/:id/status  Activate/suspend/ban
GET  /api/admin/genres          All genres
POST /api/admin/genres          Add genre
GET  /api/admin/actors          All actors
POST /api/admin/actors          Add actor
GET  /api/admin/directors       All directors
POST /api/admin/directors       Add director
POST /api/admin/notify-all      Broadcast notification
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#020202` (pure black) |
| Surface | `#141414`, `#1a1a1a` |
| Gold Primary | `#C9A84C` |
| Gold Light | `#EDD278` |
| Gold Dark | `#8B6914` |
| Text | `#F5F3EC` |
| Muted | `#888880` |
| Display Font | Cinzel (serif) |
| Sub Font | Cormorant Garamond |
| Body Font | Jost (sans-serif) |

---

## 🔧 Troubleshooting

### "MySQL connected" not showing
- Check `DB_PASSWORD` in `.env` matches your MySQL root password
- Make sure MySQL service is running (check MySQL Workbench can connect)
- Verify `cineverdex` database exists (run schema.sql again if needed)

### "Failed to load" on frontend
- Backend must be running on port 5000 (`npm run dev`)
- Frontend must be served from `http://127.0.0.1:5500` via Live Server
- Check browser console (F12) for CORS or network errors

### Port 5000 in use
Change `PORT=5001` in `.env`, then also update in `frontend/js/api.js`:
```js
const API_BASE = 'http://localhost:5001/api';
```

### nodemon not found
```bash
npm install -g nodemon
# or use: node server.js
```

### Images not loading
Movie poster images use TMDB CDN (`image.tmdb.org`) — requires internet access. They fall back to placeholder images gracefully if offline.

---

## 📦 Dependencies

### Backend
| Package | Purpose |
|---------|---------|
| express | HTTP server & routing |
| mysql2 | MySQL driver (promise-based) |
| bcrypt | Password hashing |
| jsonwebtoken | JWT auth tokens |
| node-cron | Daily recommendation scheduler |
| cors | Cross-origin request handling |
| dotenv | Environment variable loading |
| nodemon (dev) | Auto-restart on file changes |

### Frontend
Pure HTML + CSS + Vanilla JavaScript — **no build step needed**.  
Fonts loaded from Google Fonts CDN.

---

## 🚀 Production Notes

For a production deployment, additionally:
- Use environment-specific `.env` files
- Enable HTTPS (Let's Encrypt)
- Set `NODE_ENV=production`
- Use PM2 or Docker for the backend process
- Serve frontend via Nginx or Vercel
- Replace `JWT_SECRET` with a cryptographically random 64-char string

---

*CineVerdex — Built with passion for cinema lovers everywhere 🎬*

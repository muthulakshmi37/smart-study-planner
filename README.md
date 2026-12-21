# 📚 Smart Study Planner (MERN Stack)

A full-stack web app where students can log in, plan study sessions, set a reminder time for each session, and track their daily progress. Each student sees **only their own** study sessions.

## Features
- Register, login and logout (JWT authentication, bcrypt password hashing)
- Add, view, edit and delete study sessions
- Mark a session as **Completed** (or back to **Pending**)
- Dashboard showing **today's sessions**
- Reminder highlighting: **Due Now** and **Overdue** labels (shown inside the app only)
- Daily progress summary (completed vs total sessions + total minutes completed)
- Protected pages (dashboard is available only after login)
- Form validation on frontend and backend

## Technologies Used
- **Frontend:** React (Vite), React Router, Fetch API (async/await), useState, useEffect, Context API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** JWT + bcrypt (bcryptjs)
- **Tools:** VS Code, Postman, GitHub

## Folder Structure
```
smart-study-planner/
├── client/   # React frontend
└── server/   # Express + MongoDB backend
```

## Setup Steps

### 1. Clone the repository
```bash
git clone <your-repo-link>
cd smart-study-planner
```

### 2. Backend
```bash
cd server
npm install
cp .env.example .env     # on Windows: copy .env.example .env
# fill in MONGO_URI and JWT_SECRET in .env
npm run dev              # or: npm start
```
Server runs on http://localhost:5000

### 3. Frontend
```bash
cd client
npm install
cp .env.example .env     # on Windows: copy .env.example .env
npm run dev
```
App runs on http://localhost:5173

## Environment Variables (names only)

**server/.env**
| Name | Purpose |
|------|---------|
| PORT | Port for Express server |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret used to sign JWT tokens |
| CLIENT_URL | Frontend URL allowed by CORS |

**client/.env**
| Name | Purpose |
|------|---------|
| VITE_API_URL | Backend API base URL (e.g. `<backend-url>/api`) |

## API Endpoints

Base URL: `/api`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /auth/register | No | Register (name, email, password) |
| POST | /auth/login | No | Login, returns JWT token |
| GET | /auth/me | Yes | Current user |
| POST | /sessions | Yes | Create a study session |
| GET | /sessions | Yes | Get all my sessions (`?date=YYYY-MM-DD` for one day) |
| GET | /sessions/:id | Yes | Get one of my sessions |
| PUT | /sessions/:id | Yes | Update a session |
| PATCH | /sessions/:id/status | Yes | Set status `Pending` / `Completed` |
| DELETE | /sessions/:id | Yes | Delete a session |

Protected routes need the header: `Authorization: Bearer <token>`

## Database Schemas
**User:** name, email (unique), password (hashed)
**StudySession:** subject, topic, studyDate, duration (>0), reminderTime (HH:MM), status (Pending/Completed, default Pending), user (ref User)

## Test Login
> Register a new account on the Register page, or use the test account below after you create it:
- Email: `test@example.com`
- Password: `test123`

## Deployment
- Database: MongoDB Atlas
- Backend: Render (root directory `server`, start command `npm start`)
- Frontend: Vercel / Netlify (root directory `client`, build command `npm run build`, output `dist`, set `VITE_API_URL`)

Live link: `<add your live application link here>`

## Screenshots
Add 4–6 screenshots in a `screenshots/` folder: Login, Dashboard, Add Session, Progress summary.

## AI Prompts Used
> Replace these with the prompts you actually used, and write what you changed.

| # | Prompt | What I changed / corrected |
|---|--------|---------------------------|
| 1 | "Create Mongoose schemas for User and StudySession with validation" | Added reminderTime regex check (HH:MM) and min duration validation |
| 2 | "Write Express middleware to verify JWT and attach user to request" | Added check that the user still exists in DB; returned clear 401 messages |
| 3 | "My React dashboard shows wrong 'today' sessions, how to fix?" | AI used UTC date; changed to local date (todayString helper) |

**How I checked AI output:** tested every endpoint in Postman, tried invalid inputs, and logged in with two users to confirm one user cannot see the other's sessions.

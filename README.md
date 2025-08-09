A tiny full-stack app to register/login as patient or admin, book appointment slots (patient), and view all bookings (admin). Prevents double-booking by slot+date

**Tech stack & trade-offs**

Frontend: React (Create React App) + Axios + React Router
Trade-offs: CRA is simple and familiar, but heavier build output and fewer optimizations vs Vite/Next. Kept to minimize tooling complexity.

Backend: Node.js, Express, Mongoose (MongoDB Atlas), JWT auth
Trade-offs: Express/Mongoose are lightweight and fast to iterate on; no migrations by default, so schema evolutions require care.

Auth: JWT (localStorage on client)
Trade-offs: Easy to wire with Axios, but tokens in localStorage can be susceptible to XSS if you later inject unsafe HTML. HTTP-only cookies would be more secure but add cross-origin complexity.

Hosting: Backend on Render (free), Frontend on Vercel (free)
Trade-offs: Simple “git → deploy” flow; free tiers can cold-start and add latency


**Features (quick)**

Register/Login as patient or admin (radio select)

Patient: book slot (date + human slot text), view My Bookings (with createdAt timestamp)

Admin: view all bookings with patient name/email, date, slot, booked-at

Prevent double-booking: rejects same {date, slot} with 409 SLOT_TAKEN

**How to run locally (one command per service)**

Prereqs: Node 18+ (or 20+), a MongoDB URI (local or Atlas).

Backend (from ./backend):

node server.js or nodemon server.js ( main can be index.js also)
Expects .env to be present (see “Environment variables”). Starts the API at http://localhost:5000 (or your PORT).

Frontend (from ./frontend):


npm start
Expects .env to be present with REACT_APP_API_URL (see below). Opens http://localhost:3000.

**Backend → Render (Web Service)**

Push repo to GitHub.

Create Web Service on Render → choose repo.

Root Directory: backend

Build Command: npm install

Start Command: npm start

Environment (Render → Settings → Environment):

MONGO_URI = your Atlas URI (include DB name!)

JWT_SECRET = long random string

(Code) CORS: for first deploy you can allow all with app.use(cors()); later restrict origins.

**Frontend → Vercel**

In frontend/.env, point to your live API:

REACT_APP_API_URL=https://bookingsys-ii9l.onrender.com/api
Push changes to GitHub.

Vercel → New Project → Import repo → Root Directory = frontend/.

Build: npm run build

Output: build

Install: npm install

Add Environment Variable on Vercel:

REACT_APP_API_URL=https://bookingsys-ii9l.onrender.com/api

Deploy. Open your Vercel URL and test flows (patient/admin).

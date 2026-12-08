# MediSlot Clinic Appointment Booking System

ITUE301 Open-Book Practical Examination — Set B.

## Project Structure

- `/backend` — Express.js REST API, Mongoose schemas, JWT auth, `node-cache`, and `EventEmitter` reminder listener
- `/frontend` — React (Vite) SPA with protected routes and lazy-loaded `DoctorPanel`
- `.env.example` — Template for required environment variables

## MongoDB Setup Steps (MongoDB Atlas)

1. Create a free cluster in MongoDB Atlas and add a database user with read/write access.
2. In **Network Access**, allow your current IP address (or `0.0.0.0/0` for exam testing).
3. Copy your connection string (`mongodb+srv://<username>:<password>@<cluster-url>/medislot?retryWrites=true&w=majority`).
4. Create `backend/.env` using `.env.example`:
   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret_here
   PORT=5000
   ```
5. Seed initial doctors (3 doctors, 1 unavailable) and demo accounts:
   ```bash
   cd backend
   npm run seed
   ```
   Seeded accounts:
   - Patient: `patient@medislot.com` / `patient123`
   - Doctor: `doctor@medislot.com` / `doctor123`

## Run Instructions

### Backend
```bash
cd backend
npm install
npm start
# or: node server.js
```
Backend runs on `http://localhost:5000` (API base: `http://localhost:5000/api/v1`).

### Frontend
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api/v1
```
Run the development server:
```bash
cd frontend
npm install
npm run dev
```
Build for production:
```bash
cd frontend
npm run build
```

## Richardson Maturity Model (Task 3)

This API reaches **Level 2 (Resources + HTTP Verbs + Status Codes)** of the Richardson Maturity Model. It exposes distinct resource-oriented endpoints (`/api/v1/auth`, `/api/v1/doctors`, `/api/v1/appointments`) using appropriate HTTP verbs (`GET`, `POST`, `PATCH`) and semantically accurate status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without HATEOAS hypermedia controls (Level 3).

## Lazy Loading Bundle-Size Measurement (Task 2)

Measured using `npm run build` (`vite build`) in `/frontend`:

| Build State | Main JS Bundle | Main JS Size (Raw / Gzip) | Lazy Chunk (`DoctorPanel`) |
| :--- | :--- | :--- | :--- |
| Before `React.lazy` (static import) | `dist/assets/index-CtrUzbww.js` | `176.20 kB` / `57.08 kB` | None (bundled in main JS) |
| After `React.lazy` + `Suspense` | `dist/assets/index-DN_MNmKu.js` | `178.39 kB` / `57.94 kB` | `dist/assets/DoctorPanel-BZPFh7Xr.js` (`0.60 kB` / `0.36 kB` gzip) |

## Cache Response-Time Evidence (Task 5b)

Measured `GET /api/v1/doctors` across 3 `X-Cache: MISS` and 3 `X-Cache: HIT` requests (server-side `requestLogger` / client end-to-end):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| :--- | :--- | :--- |
| 1 | 25.91 | 8.74 |
| 2 | 9.85 | 2.91 |
| 3 | 13.49 | 13.37 |
| **Average** | **16.42 ms** | **8.34 ms** |

Serving from `node-cache` (`HIT`) eliminates the MongoDB query round-trip and database serialization overhead, cutting response latency roughly in half locally (and even more significantly against remote MongoDB Atlas).

## Scaling Analysis (Task 5d)

Running 3 backend instances behind a load balancer breaks stateful in-memory assumptions: `node-cache` becomes inconsistent because `PATCH /api/v1/doctors/:id` only invalidates one instance's cache, in-process `EventEmitter` reminders stay trapped in one process and are lost on crash, and the read-then-write slot-clash check (`findOne` + `create`) suffers a race condition allowing simultaneous bookings on two instances to double-book the same slot. To fix these, replace `node-cache` with a shared external **Redis** cache, replace the local `EventEmitter` with a durable message queue (e.g., **BullMQ/Redis or RabbitMQ**), and enforce a **MongoDB partial unique index** (`{ doctorId: 1, date: 1, timeSlot: 1 }` with `partialFilterExpression: { status: { $ne: 'cancelled' } }`) for atomic clash prevention. Externalizing cache, async jobs, and concurrency locks makes every API instance truly **stateless**, so any load-balanced instance can safely handle any request.

# MediSlot - Clinic Appointment Booking (ITUE301 Set B)

## Run

**MongoDB:** Install MongoDB locally (or create an Atlas cluster) and put its URL in `backend/.env`.

**Backend:**
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm start
```
(Also works with `node server.js`.)

**Frontend:**
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

**Seeded doctor login:**
- Email: `doctor@medislot.test`
- Password: `Doctor@123`

Patients can register from the login page.

## Richardson Maturity Model: Level 2

Resources have their own URLs (`/api/v1/appointments/:id`) and the API uses HTTP verbs and status codes correctly (POST 201, PATCH, 401/403/409).

It does not return hypermedia links (HATEOAS), so it stops short of Level 3.

## Bundle Size (npm run build)

| Build | Main JS bundle |
|---|---|
| Before lazy loading (static import of DoctorPanel) | ___ kB |
| After lazy loading (React.lazy) | ___ kB |

## Cache Timing, GET /api/v1/doctors (Postman)

| Run | MISS (ms) | HIT (ms) |
|---|---|---|
| 1 | ___ | ___ |
| 2 | ___ | ___ |
| 3 | ___ | ___ |
| Average | ___ | ___ |

**Interpretation:** ___ (One sentence explaining why HIT is faster than MISS.)

## Scaling Analysis (3 Instances Behind a Load Balancer)

- **node-cache:** Lives in each process, so instance A can serve stale doctor data after instance B invalidated its own copy. Replace it with a shared Redis cache.
- **EventEmitter:** Only reaches listeners in its own process, and a crash loses queued reminders. Use a durable queue (BullMQ/Redis or RabbitMQ) so any worker can process them.
- **Slot-clash check:** Is check-then-insert, so two instances can both pass the check and double-book. Add a database-level guarantee, such as a unique index on doctor+date+slot for active bookings, or an atomic upsert/transaction.
- **Stateless design:** Keep no shared state in process memory. JWT auth is already stateless; cache, events and locks must move to external services.
# Portfolio — MERN Stack

A professional portfolio and "Proof of Competence" engine built with MongoDB, Express, React (Vite), and Node.js.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, Vite, Tailwind CSS v4, Framer Motion, TanStack React Query, Zod |
| **Backend** | Node.js, Express, Mongoose |
| **Database** | MongoDB Atlas |
| **Auth** | JWT (bcryptjs + jsonwebtoken) |

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas cluster (or local MongoDB)

### 1. Backend

```bash
cd server
cp .env.example .env        # Fill in MONGO_URI and JWT_SECRET
npm install
npm run dev                  # Starts on http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install
npm run dev                  # Starts on http://localhost:5173
```

The Vite dev server proxies `/api` requests to the backend.

### 3. Seed Admin User

Send a one-time POST request to create the admin account:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"yourpassword"}'
```

Then log in at [http://localhost:5173/admin/login](http://localhost:5173/admin/login).

---

## Project Structure

```
portfolio/
├── server/                  # Express API
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── client/                  # React (Vite) SPA
│   └── src/
│       ├── api/             # Axios + React Query hooks
│       ├── components/      # Layout, sections, UI
│       ├── lib/             # Utilities, Zod validators
│       └── pages/           # Home, CaseStudy, Admin
└── README.md
```

---

## Deployment

### Frontend → Vercel

1. Connect your GitHub repo to [Vercel](https://vercel.com).
2. Set **Root Directory** to `client`.
3. Set **Build Command** to `npm run build` and **Output Directory** to `dist`.
4. Add the environment variable `VITE_API_URL` pointing to your backend URL (e.g. `https://your-api.onrender.com`).

### Backend → Render

1. Create a new **Web Service** on [Render](https://render.com).
2. Set **Root Directory** to `server`.
3. Set **Build Command** to `npm install` and **Start Command** to `node server.js`.
4. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`.
5. Update `cors` origin in `server.js` to your Vercel domain.

---

## License

MIT

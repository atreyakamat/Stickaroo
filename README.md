# Stickaroo — Luxury Skeuomorphic Sticky Notes

Stickaroo is a production-ready MERN platform delivering cinematic skeuomorphic sticky notes with tactile motion, depth layers, and a premium black-and-white aesthetic.

## Stack
- **Frontend:** React + Vite + TypeScript, Zustand, React Router, Framer Motion, TailwindCSS (custom skeuo plugin)
- **Backend:** Node.js, Express, TypeScript, JWT auth, Zod validation, MongoDB via Mongoose
- **Testing:** Vitest + Testing Library + MSW (client), Jest + Supertest + Mongo Memory Server (server)
- **Deployment:** Vercel (client), Docker + PM2 + Render/Railway configs (server)

## Folders
- `client/` — React application
- `server/` — Express API
- `docs/` — Architecture, design system, deployment playbooks
- `design/` — Logos, favicon, texture references

## Quickstart
```bash
# Install
cd server && npm install
cd ../client && npm install

# Development
cd server && npm run dev
cd ../client && npm run dev
```

Set environment variables per `server/.env.example`, then open `http://localhost:5173`.

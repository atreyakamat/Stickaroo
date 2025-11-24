# Stickaroo Architecture

## Overview
Stickaroo is split into `client` (Vite React SPA) and `server` (Express REST API). A MongoDB Atlas cluster persists users, folders, notes. JWT tokens secure API calls; the client uses an Axios layer with interceptors for auth + retries.

## Frontend
- **Routing:** React Router DOM with protected routes and lazy-loaded pages.
- **State:** Zustand stores for auth + notes, optimistic updates with undo/redo history.
- **Styling:** TailwindCSS with custom skeuomorphic plugin for embossing, shadows, textures.
- **Motion:** Framer Motion for parallax, drag/tilt, and magnetic hover states.
- **Offline:** SWR + local Zustand persistence gives resilience when API is offline.

## Backend
- **Express App:** Modular routers for auth, notes, folders mounted under `/api`.
- **Security:** Helmet, CORS, rate limiter, JWT auth middleware, bcrypt password hashing.
- **Validation:** Zod schemas via middleware.
- **Errors:** Centralized ApiError + error handler.
- **Testing:** Jest + Supertest using Mongo Memory Server.

## Data Model
```mermaid
classDiagram
  User <|-- Note
  User <|-- Folder
  Folder <|-- Note
  class User {
    +string username
    +string email
    +string passwordHash
    +Date createdAt
  }
  class Folder {
    +ObjectId owner
    +string name
    +Date createdAt
  }
  class Note {
    +ObjectId owner
    +ObjectId folder
    +string content
    +string color
    +bool pinned
    +bool archived
    +Date deletedAt
    +float transparency
    +float rotation
    +position {x,y}
  }
```

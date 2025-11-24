# MongoDB Atlas Setup

1. Create a **Shared Cluster** in MongoDB Atlas.
2. Create database user `stickaroo` with strong password.
3. Allow IP access for your deployment (0.0.0.0/0 for dev).
4. Copy the connection string and place it in `server/.env` as `MONGO_URI`.
5. Collections are generated automatically:
   - `users`
   - `notes`
   - `folders`

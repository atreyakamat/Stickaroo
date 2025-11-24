# Run Stickaroo Locally

1. **Clone + Install**
   ```bash
   git clone <repo>
   cd Stickaroo
   cd server && npm install
   cd ../client && npm install
   ```
2. **Configure Environment**
   - Duplicate `server/.env.example` to `.env`
   - Fill MongoDB Atlas URI + JWT secret
3. **Start Backend**
   ```bash
   cd server
   npm run dev
   ```
   API lives at `http://localhost:5000/api`
4. **Start Frontend**
   ```bash
   cd ../client
   npm run dev
   ```
   Vite serves at `http://localhost:5173`
5. **Testing**
   ```bash
   cd server && npm test
   cd ../client && npm run test
   ```

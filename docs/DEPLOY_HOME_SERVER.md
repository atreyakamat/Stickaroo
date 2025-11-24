# Deploy Stickaroo on a Home Server

## Requirements
- Docker + Docker Compose
- Node 20 runtime (optional if using Docker)
- Reverse proxy (Caddy / Nginx) for TLS

## Steps
1. **Backend Container**
   ```bash
   cd server
   docker build -t stickaroo-api .
   docker run -d --name stickaroo-api -p 5000:5000 --env-file .env stickaroo-api
   ```
2. **Frontend Build** (Vercel-ready but can self-host)
   ```bash
   cd client
   npm install
   npm run build
   npx serve dist -l 4173
   ```
3. **Reverse Proxy** (Caddy example)
   ```
   stickaroo.example.com {
     reverse_proxy 127.0.0.1:4173
   }

   api.stickaroo.example.com {
     reverse_proxy 127.0.0.1:5000
   }
   ```
4. **PM2 Option**
   ```bash
   cd server
   npm run build
   pm2 start ecosystem.config.js
   ```

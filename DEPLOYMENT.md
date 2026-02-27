# ArogyaNet - Deployment Guide

## Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB Atlas account (for production database)
- GitHub account
- A hosting platform (Vercel, Heroku, DigitalOcean, etc.)

## Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/codenex.git
cd codenex-main
```

### 2. Install Dependencies
```bash
npm run install-all
```

### 3. Configure Environment Variables
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your MongoDB URI and JWT secret

# Frontend
cp frontend/.env.example frontend/.env (if needed)
```

### 4. Run Locally
```bash
npm start
```

Frontend: http://localhost:5174
Backend: http://localhost:5000

---

## Deployment

### **Option 1: Vercel (Frontend Only)**

1. **Push to GitHub** (see Git Setup section below)
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Select the `frontend` directory as root
5. Set environment variables (if any)
6. Deploy!

### **Option 2: Heroku (Full Stack)**

**Prerequisites:** Heroku CLI installed

```bash
heroku login
heroku create your-app-name
heroku addons:create mongolab:sandbox
git push heroku main
```

### **Option 3: DigitalOcean (Full Stack)**

1. Create a Droplet (Ubuntu 22.04)
2. SSH into server
3. Install Node.js and MongoDB
4. Clone repository
5. Setup environment variables
6. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start backend/server.js --name arogyanet-backend
pm2 save
pm2 startup
```

### **Option 4: Railway (Full Stack - Easiest)**

1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. Create new project → Import GitHub repo
4. Add MongoDB service
5. Set environment variables
6. Deploy!

---

## Git Setup & GitHub

### 1. Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial commit: ArogyaNet full stack application"
```

### 2. Create GitHub Repository
- Go to [github.com/new](https://github.com/new)
- Create repository named `codenex` (or your preferred name)
- **DO NOT** initialize with README/gitignore

### 3. Connect Local Repo to GitHub
```bash
git remote add origin https://github.com/your-username/codenex.git
git branch -M main
git push -u origin main
```

### 4. Future Commits
```bash
git add .
git commit -m "Your message here"
git push origin main
```

---

## Production Checklist

- [ ] Set `NODE_ENV=production` in backend
- [ ] Update `FRONTEND_URL` to production domain
- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Set up MongoDB Atlas (if using)
- [ ] Enable CORS for production domain only
- [ ] Set up HTTPS/SSL certificate
- [ ] Configure environment variables on hosting platform
- [ ] Test all API endpoints
- [ ] Setup monitoring and logging

---

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB URI is correct in `.env`
- Add your IP to MongoDB Atlas whitelist

**Port Already in Use:**
```bash
# Kill process on port 5173/5174
Get-Process -Id (Get-NetTCPConnection -LocalPort 5174).OwningProcess | Stop-Process
```

**Dependencies Issues:**
```bash
rm -r node_modules package-lock.json
npm install --force
```

---

## Support
For issues, create a GitHub issue or check the README.md

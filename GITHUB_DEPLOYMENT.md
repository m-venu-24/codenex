# 🚀 Quick Start: Deploy to GitHub & Production

## Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `codenex` (or your choice)
3. Leave other options unchecked
4. Click "Create repository"

## Step 2: Connect Local Repository to GitHub
```powershell
cd c:\Users\VENU\OneDrive\Desktop\codenex-main

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/codenex.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 3: Verify on GitHub
- Visit https://github.com/YOUR_USERNAME/codenex
- You should see all your code!

---

## 📱 One-Click Deployment Options

### **Best for Frontend: Vercel**
1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import GitHub repo
4. Select root directory: `frontend`
5. Click "Deploy"
✅ Your site goes live in 1 min!

### **Best for Full Stack: Railway**
1. Go to https://railway.app/login
2. Create new project
3. Deploy from GitHub
4. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `FRONTEND_URL`
5. Click "Deploy"

### **Best for Control: DigitalOcean**
1. Create Ubuntu 22.04 Droplet
2. SSH into server
3. Run deployment commands (see DEPLOYMENT.md)

---

## 🔐 Important: Set Environment Variables

**In Backend `.env` (DO NOT commit):**
```
MONGODB_URI=your-real-mongodb-uri
JWT_SECRET=generate-a-strong-random-string
FRONTEND_URL=your-production-front-end-url
```

**How to generate JWT_SECRET:**
```powershell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((Get-Random -SetSeed (Get-Random) -Minimum 1000000000000000 -Maximum 9999999999999999).ToString())) 
```

---

## 📊 Project Structure for Deployment

```
codenex/
├── frontend/          ← Deploy to Vercel
├── backend/           ← Deploy to Railway/DigitalOcean
├── ml/                ← Optional ML models
├── docker/            ← Docker deployment (optional)
└── DEPLOYMENT.md      ← Full deployment guide
```

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] .env files created (NOT committed)
- [ ] MongoDB Atlas account created
- [ ] Deployment platform selected
- [ ] Environment variables configured
- [ ] Frontend deployed
- [ ] Backend deployed
- [ ] Test API endpoints
- [ ] Monitor logs for errors

---

## 🆘 Troubleshooting

**"fatal: 'origin' does not appear to be a git repository"**
```powershell
# Make sure you're in the project root
cd c:\Users\VENU\OneDrive\Desktop\codenex-main
git status
```

**"Permission denied (publickey)"**
- Add SSH key to GitHub: https://github.com/settings/keys
- Or use HTTPS with GitHub token

**Port conflicts**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process
```

---

## 📚 Next Steps

1. ✅ Push to GitHub
2. ✅ Set up MongoDB Atlas (https://www.mongodb.com/cloud/atlas)
3. ✅ Choose deployment platform
4. ✅ Deploy frontend
5. ✅ Deploy backend
6. ✅ Share live URL with team!

---

**Questions?** Check DEPLOYMENT.md for detailed instructions

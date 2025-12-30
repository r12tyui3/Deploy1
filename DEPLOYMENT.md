# 🚀 Deployment Guide

This guide explains how to deploy the Mini User Management System to **Render** (Backend) and **Vercel** (Frontend).

---

## 📦 Prerequisites

1. GitHub repository with your code pushed
2. MongoDB Atlas database (already set up ✅)
3. Render account (free): https://render.com
4. Vercel account (free): https://vercel.com

---

## 🔧 Backend Deployment (Render)

### Step 1: Push to GitHub

```bash
cd "Backend_Assignment_Intern Project"
git init
git add .
git commit -m "Initial commit - Mini User Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/user-management.git
git push -u origin main
```

### Step 2: Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `user-management-api`
   - **Region**: Oregon (or closest to you)
   - **Branch**: `main`
   - **Root Directory**: `server`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### Step 3: Add Environment Variables

In Render dashboard, add these environment variables:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | `mongodb+srv://dbadmin:PurpleMerit2024@cluster0.dml82mj.mongodb.net/user_management` |
| `JWT_SECRET` | Generate a random 64-character string |
| `JWT_EXPIRES_IN` | `7d` |
| `CORS_ORIGIN` | Your Vercel URL (add after deploying frontend) |

### Step 4: Deploy

Click **"Create Web Service"** and wait for deployment. 

Your API will be live at: `https://user-management-api.onrender.com`

---

## 🎨 Frontend Deployment (Vercel)

### Step 1: Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Step 2: Add Environment Variables

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://user-management-api.onrender.com/api` |

### Step 3: Deploy

Click **"Deploy"** and wait for build to complete.

Your frontend will be live at: `https://your-project.vercel.app`

---

## 🔗 Final Step: Update CORS

Go back to **Render** and update the `CORS_ORIGIN` environment variable with your Vercel URL:

```
CORS_ORIGIN=https://your-project.vercel.app
```

---

## ✅ Deployment Checklist

- [ ] Backend deployed to Render
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured
- [ ] CORS origin updated
- [ ] Test login functionality
- [ ] Test admin features

---

## 🔒 Production Security Tips

1. **Change JWT Secret**: Use a strong, unique secret in production
2. **Update MongoDB Password**: Use a stronger password
3. **Restrict IP Access**: In MongoDB Atlas, remove 0.0.0.0/0 and add only Render's IP
4. **Enable HTTPS**: Both Render and Vercel provide free SSL

---

## 📝 Submission Links

After deployment, include these in your README:

- **Frontend (Vercel)**: https://your-project.vercel.app
- **Backend (Render)**: https://user-management-api.onrender.com
- **GitHub**: https://github.com/YOUR_USERNAME/user-management

---

**Good luck with your submission! 🎉**

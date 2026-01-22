# 🚀 Free Deployment Guide

This guide describes how to deploy your full-stack Task Management application for free using:
- **Database**: Supabase (PostgreSQL)
- **Backend**: Render (Node.js)
- **Frontend**: Vercel (Next.js)

---

## 1. Database Setup (Supabase)
Since free cloud platforms have ephemeral file systems (they wipe data on restart), you **cannot** use SQLite (`dev.db`). You must switch to PostgreSQL.

1.  **Create a Project**:
    - Go to [Supabase](https://supabase.com/).
    - Sign up and create a new project.
    - Save your **Database Password**.

2.  **Get Connection String**:
    - Go to **Project Settings** -> **Database** -> **Connection string** -> **URI**.
    - Copy the connection string. It will look like:
        `postgresql://postgres.youruser:password@aws-0-us-east-1.pooler.supabase.com:6543/postgres`
    - Replace `[YOUR-PASSWORD]` with the password you created.

3.  **Update Your Code**:
    - Open `server/prisma/schema.prisma`.
    - Change the provider from `"sqlite"` to `"postgresql"`.
    
    ```prisma
    datasource db {
      provider = "postgresql"
      url      = env("DATABASE_URL")
    }
    ```

4.  **Migrate**:
    - Update your local `.env` file in `server/` with the new `DATABASE_URL` (the Supabase one).
    - Run the migration:
      ```bash
      npx prisma migrate dev --name init_postgres
      ```

---

## 2. Backend Deployment (Render)

1.  **Push to GitHub**: Make sure your project is pushed to a GitHub repository.

2.  **Create Web Service**:
    - Go to [Render Dashboard](https://dashboard.render.com/).
    - Click **New +** -> **Web Service**.
    - Connect your GitHub repository.

3.  **Configure Service**:
    - **Name**: `task-management-api` (or similar)
    - **Root Directory**: `server`
    - **Environment**: `Node`
    - **Build Command**: `npm install && npx prisma generate && npm run build`
    - **Start Command**: `npm start`
    - **Plan**: Free

4.  **Environment Variables**:
    Add the following in the **Environment** tab:
    - `DATABASE_URL`: Your Supabase connection string.
    - `JWT_ACCESS_SECRET`: Your customized secret.
    - `JWT_REFRESH_SECRET`: Your customized secret.
    - `CLIENT_URL`: The URL of your frontend (you will get this in the next step, e.g., `https://your-app.vercel.app`). For now, you can leave it blank or put `http://localhost:3000` and update it later.

5.  **Deploy**: Click **Create Web Service**. Wait for it to go live. Copy the **Service URL** (e.g., `https://task-api.onrender.com`).

---

## 3. Frontend Deployment (Vercel)

1.  **Create Project**:
    - Go to [Vercel Dashboard](https://vercel.com/dashboard).
    - Click **Add New...** -> **Project**.
    - Import your GitHub repository.

2.  **Configure Project**:
    - **Root Directory**: Click "Edit" and select `client`.
    - **Framework Preset**: Next.js (should be auto-detected).

3.  **Environment Variables**:
    - Since you likely have hardcoded `http://localhost:5000` in your axios calls or `process.env` in Next.js, you need to point them to the Render backend.
    - If your frontend uses an env var (e.g., `NEXT_PUBLIC_API_URL`), add it here:
        - `NEXT_PUBLIC_API_URL`: `https://your-service-name.onrender.com` (The URL you got from Render).

    *Note: If you hardcoded `http://localhost:5000` in your `client/src/utils/axios.ts` or similar, you MUST update it to use an environment variable (like `process.env.NEXT_PUBLIC_API_URL`) before deploying.*

4.  **Deploy**: Click **Deploy**.

---

## 4. Final Wiring

1.  Once Vercel deploys, copy your new **Frontend Domain** (e.g., `https://my-task-app.vercel.app`).
2.  Go back to **Render Dashboard** -> Your Service -> **Environment**.
3.  Update (or Add) `CLIENT_URL` with your Vercel domain (no trailing slash).
4.  **Save Changes**. Render will redeploy.

🎉 **You are live!**

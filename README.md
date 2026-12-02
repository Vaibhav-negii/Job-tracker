🔗 **Live App:** https://job-tracker-fqqzp22cr-vaibhavnegii240-3749s-projects.vercel.app
🔗 **API:** https://job-tracker-k1tp.onrender.com/api/application

# Job Application Tracker

Track job applications from wishlist to offer: add applications, update status, write notes, and see a dashboard of counts.

> **Note:** The API is hosted on Render's free tier. If it hasn't been used in 15 minutes, the first request may take ~30 seconds to wake up the server (cold start). Subsequent requests will be fast.

## Features
- Add an application (company, role, job link, location, source)
- 7 statuses: wishlist · applied · oa · interview · offer · rejected · ghosted
- Filter by status and see dashboard counts
- Detail page: edit status, write notes, and delete applications
- Input validation and error handling on the API

## Tech Stack
- **Frontend:** React, TypeScript, React Router, Vite, Vercel
- **Backend:** Node.js, Express, Prisma, Render
- **Database:** PostgreSQL (Neon)

## Run Locally

**1. Backend (`job-tracker-api` or `backend`)**
```bash
cd backend
# Add a .env file with: DATABASE_URL="your_neon_or_local_db_url" PORT=5000
npm install
npx prisma migrate dev
npm run dev
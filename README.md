# GreenBadge — Security Guard Services Website (MERN Stack)

A modern, responsive corporate website for **GreenBadge Security Services** (headquartered in Hyderabad, Telangana), featuring:
- **16+ public pages** (Home, About Us, Services, Why Choose Us, Life at GreenBadge, Locations, Gallery with Lightbox, Testimonials, Searchable FAQ, Careers, Blog/News with Article Reader, Contact Us, Customer Support, Privacy Policy, Terms & Conditions)
- **Security Guard Registration** with passport photo upload (`multipart/form-data`, stored on Cloudinary)
- **Client Registration & Quote Request** with live indicative **₹ (INR)** estimator
- **Authenticated Admin Dashboard** (JWT login, Overview KPIs & pipeline bars, Guard Applications with photo viewer, Client Requests, Contact Enquiries, search, status updates, notes, delete & CSV export)
- **WhatsApp Integration**, mobile sticky action bar, and Indian `+91` mobile validation

---

## Tech Stack
- **Frontend:** React 18, Vite 6, Tailwind CSS v4, React Router v6, Framer Motion, Lucide Icons
- **Backend:** Node.js, Express 4, Mongoose (MongoDB), Zod validation, Multer file uploads, JWT + bcryptjs auth, Helmet, CORS, Rate Limiting
- **Database:** MongoDB (Atlas M0 free tier or local `mongod`) — *plus automatic persistent local JSON fallback (`backend/data/greenbadge-local.json`) so everything works locally right away even before connecting MongoDB.*

---

## Running Locally

Open **two terminal tabs** in this folder:

### Terminal 1 — Backend API (`http://localhost:5001`)
```bash
cd backend
npm install
npm run dev
```

### Terminal 2 — React Frontend (`http://localhost:5173`)
```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Local Admin Dashboard Credentials
- URL: **http://localhost:5173/admin**
- Email: `admin@greenbadge.in`
- Password: `GreenBadge@2026`

*(Change these in `backend/.env` before deploying to production!)*

---

## Connecting MongoDB (Atlas Free Tier or Local)
1. Create a free **M0** cluster at [MongoDB Atlas](https://www.mongodb.com/atlas), add a database user, allow Network Access `0.0.0.0/0`, and copy your connection string.
2. Open `backend/.env` and set:
   ```env
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/greenbadge?retryWrites=true&w=majority
   ```
3. Restart the backend (`npm run dev`). It will automatically connect to MongoDB and seed the admin account + sample Hyderabad records on first run.

---

## Deploying Free Later
1. **Database:** MongoDB Atlas M0 (free)
2. **Backend:** Render Web Service (`Root Directory: backend`, Build: `npm install`, Start: `node src/server.js`, set `MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`)
3. **Frontend:** Vercel (`Root Directory: frontend`, set `VITE_API_URL=https://your-backend.onrender.com`, `vercel.json` is already included for React Router SPA routes)

---

> **Note:** All company details, license references, team names, phone numbers, testimonials, and sample INR rates are placeholder dummy content designed for easy replacement with official GreenBadge details.

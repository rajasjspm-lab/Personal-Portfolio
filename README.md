# 🌐 Project 6 — Full Stack Portfolio Website

A complete full-stack portfolio website with a **public-facing frontend** and a **secure admin dashboard** for editing all content — no code changes required.

---

## 📁 Project Structure

```
project6-fullstack-portfolio/
├── backend/                  # Express.js REST API
│   ├── models/               # Mongoose schemas (User, Bio, Project, Skill)
│   ├── routes/               # API routes (auth, projects, bio, skills, contact)
│   ├── middleware/           # JWT auth + admin guard
│   ├── server.js             # Entry point
│   ├── seed.js               # Database seeder
│   └── .env.example          # Environment variables template
│
├── frontend/                 # React + Vite application
│   └── src/
│       ├── pages/            # Home, Projects, Contact + Admin pages
│       ├── components/       # Navbar, ProjectCard, AdminLayout, AdminSidebar
│       ├── context/          # AuthContext (JWT + user state)
│       └── utils/            # Axios instance with interceptors
│
└── README.md
```

---

## ⚙️ Setup & Installation

### 1. Clone / Extract the project

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and email config
```

### 3. Seed the database (optional but recommended)

```bash
node seed.js
```

This creates:
- An admin user (email/password from `.env`)
- Sample bio, 3 projects, and 11 skills

### 4. Frontend Setup

```bash
cd ../frontend
npm install
```

### 5. Run both in development

Open two terminals:

```bash
# Terminal 1 — Backend (port 5000)
cd backend && npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend && npm run dev
```

---

## 🔐 Admin Access

| Field    | Default              |
|----------|----------------------|
| Email    | admin@portfolio.com  |
| Password | Admin@123            |

> Change these in your `.env` before deploying!

Navigate to `http://localhost:5173/admin` to access the dashboard.

---

## 🌍 API Endpoints

### Public (no auth required)
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/bio              | Get portfolio owner bio |
| GET    | /api/projects         | List all projects    |
| GET    | /api/projects/:id     | Get single project   |
| GET    | /api/skills           | List all skills      |
| POST   | /api/contact          | Send contact message |

### Protected (JWT required)
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | /api/auth/login       | Admin login          |
| GET    | /api/auth/me          | Get current user     |
| POST   | /api/bio              | Create/update bio    |
| POST   | /api/projects         | Create project       |
| PUT    | /api/projects/:id     | Update project       |
| DELETE | /api/projects/:id     | Delete project       |
| POST   | /api/skills           | Add skill            |
| PUT    | /api/skills/:id       | Update skill         |
| DELETE | /api/skills/:id       | Delete skill         |

---

## 🚀 Deployment

### Frontend → Vercel / Netlify

```bash
cd frontend
npm run build
# Deploy the `dist/` folder
```

Set environment variable:
- `VITE_API_URL` → your backend URL (update `vite.config.js` proxy for production)

### Backend → Render / Railway / Heroku

1. Push backend to GitHub
2. Create a new Web Service on Render
3. Set environment variables from `.env`
4. Build command: `npm install`
5. Start command: `node server.js`

### MongoDB → MongoDB Atlas (Free tier)

1. Create a cluster at mongodb.com/atlas
2. Get the connection string
3. Set as `MONGODB_URI` in your backend env

---

## 🧰 Tech Stack

| Layer      | Technology               |
|------------|--------------------------|
| Frontend   | React 18, Vite, React Router v6 |
| Styling    | Custom CSS (design system) |
| HTTP       | Axios with JWT interceptors |
| Backend    | Express.js, Node.js       |
| Auth       | JWT (jsonwebtoken) + bcryptjs |
| Database   | MongoDB + Mongoose        |
| Email      | Nodemailer                |
| Validation | express-validator         |
| Security   | express-rate-limit, CORS  |
| Deploy     | Vercel (FE) + Render (BE) |

---

## 🔒 Security Features

- JWT tokens with expiry (7 days default)
- Passwords hashed with bcryptjs (12 salt rounds)
- Rate limiting (100 req / 15 min per IP)
- CORS configured to allow only your frontend origin
- Registration disabled in production mode
- Admin-only middleware on all mutation routes

---

## 💡 Concepts Demonstrated

- ✅ **Frontend (React)** — SPA with routing, context, and hooks
- ✅ **Backend (Express.js)** — REST API with MVC-style structure
- ✅ **API Handling** — Axios instance, request/response interceptors
- ✅ **Authentication** — JWT login, protected routes, role-based access
- ✅ **Authorization** — `protect` + `adminOnly` middleware chain
- ✅ **Cloud Deployment** — Ready for Vercel + Render + MongoDB Atlas

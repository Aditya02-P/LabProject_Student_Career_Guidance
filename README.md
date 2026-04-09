# 🎓 Student Career Guidance Platform

A full-stack web application that helps students bridge the gap between academic learning and career preparation. Powered by Google Gemini AI, the platform delivers personalized career roadmaps, job market insights, resume analysis, and study note management — all in one place.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | JWT-based register/login with secure password hashing |
| 👤 **User Profile** | Store academic info, target role, skills, GitHub & LinkedIn links |
| 🗺️ **Career Roadmap** | AI-generated step-by-step visual career paths using React Flow |
| 📊 **Job Trends** | Real-time salary ranges, in-demand skills, and market demand analysis |
| 📄 **Resume Analyzer** | Paste your resume to get a skill match score and improvement tips |
| 📝 **Study Notes** | Full CRUD notes manager to organize your learning journey |
| 📈 **Dashboard** | Profile completion tracker, resume score, skills & notes summary |

---

## 🛠️ Tech Stack

### Backend

| Technology | Version | Purpose |
|-----------|---------|---------|
| Python | 3.7+ | Server-side language |
| Flask | 3.0.0 | Web framework |
| Flask-SQLAlchemy | 3.1.1 | ORM & database management |
| Flask-CORS | 4.0.0 | Cross-origin request handling |
| SQLite | — | Lightweight file-based database |
| PyJWT | 2.8.0 | JSON Web Token authentication |
| Werkzeug | 3.0.1 | Password hashing & WSGI utilities |
| Google Generative AI | 0.3.2 | Gemini AI integration |
| python-dotenv | 1.0.0 | Environment variable management |

### Frontend

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI framework |
| React Router | 6.21.0 | Client-side routing |
| Vite | 5.4.0 | Build tool & development server |
| Tailwind CSS | 3.4.0 | Utility-first CSS framework |
| React Flow | 12.0.0 | Interactive node-based career roadmap |
| Recharts | 2.10.0 | Data visualization (charts & graphs) |
| Axios | 1.6.0 | HTTP client |
| Lucide React | 0.300.0 | Icon library |

---

## 📁 Project Structure

```
LabProject_Student_Career_Guidance/
├── backend/                        # Python Flask API
│   ├── app.py                      # Application factory & entry point
│   ├── models.py                   # SQLAlchemy database models
│   ├── requirements.txt            # Python dependencies
│   ├── .env.example                # Environment variable template
│   ├── instance/
│   │   └── database.db             # SQLite database (auto-created)
│   ├── routes/
│   │   ├── auth.py                 # Register, login, current user
│   │   ├── profile.py              # Profile CRUD
│   │   ├── notes.py                # Notes CRUD
│   │   ├── ai.py                   # Career roadmap & job trends (AI)
│   │   └── resume.py               # Resume analysis (AI)
│   └── services/
│       └── gemini_service.py       # Google Gemini AI service layer
│
└── frontend/                       # React + Vite SPA
    ├── index.html                  # HTML entry point
    ├── vite.config.js              # Vite config (proxy, port)
    ├── tailwind.config.js          # Tailwind theme & animations
    ├── package.json                # npm dependencies & scripts
    └── src/
        ├── main.jsx                # React app bootstrap
        ├── App.jsx                 # Route definitions
        ├── context/
        │   └── AuthContext.jsx     # Global auth state
        ├── components/
        │   ├── ProtectedRoute.jsx  # Auth-guarded route wrapper
        │   ├── Layout/
        │   │   ├── DashboardLayout.jsx
        │   │   ├── Navbar.jsx
        │   │   └── Sidebar.jsx
        │   └── UI/                 # Reusable components
        │       ├── Button.jsx
        │       ├── Card.jsx
        │       ├── Input.jsx
        │       ├── TagInput.jsx
        │       ├── ProgressBar.jsx
        │       └── SkeletonLoader.jsx
        ├── pages/
        │   ├── Landing.jsx         # Public landing page
        │   ├── Login.jsx           # Login & registration
        │   ├── Dashboard.jsx       # Main dashboard
        │   ├── Profile.jsx         # Profile editor
        │   ├── CareerRoadmap.jsx   # AI roadmap visualizer
        │   ├── JobTrends.jsx       # Job market analytics
        │   ├── ResumeAnalyzer.jsx  # Resume analysis tool
        │   └── Notes.jsx           # Study notes manager
        └── services/
            └── api.js              # Axios instance & interceptors
```

---

## 🚀 Getting Started

### Prerequisites

- **Python** 3.7 or higher
- **Node.js** 14 or higher & npm
- **Google Generative AI API Key** — [Get one here](https://aistudio.google.com/app/apikey)

---

### Backend Setup

```bash
# 1. Navigate to the backend directory
cd backend

# 2. (Optional) Create and activate a virtual environment
python -m venv venv
source venv/bin/activate       # On Windows: venv\Scripts\activate

# 3. Install Python dependencies
pip install -r requirements.txt

# 4. Configure environment variables
cp .env.example .env
# Edit .env and set GEMINI_API_KEY and SECRET_KEY

# 5. Start the Flask development server
python app.py
```

> The backend API will be available at **http://localhost:5000**

---

### Frontend Setup

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install npm dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

> The frontend app will be available at **http://localhost:3000**

Other available scripts:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint code quality checks |

---

## 🔧 Environment Variables

Create a `.env` file inside the `backend/` directory using the provided template:

```bash
cp backend/.env.example backend/.env
```

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | ✅ Yes | Google Gemini AI API key for AI-powered features |
| `SECRET_KEY` | ✅ Yes | Secret key used to sign JWT tokens |

> ⚠️ **Never commit your `.env` file to version control.** It is already included in `.gitignore`.

---

## 📡 API Reference

### Base URL

```
http://localhost:5000/api
```

### Authentication

Protected endpoints require a `Bearer` token in the request header:

```
Authorization: Bearer <JWT_TOKEN>
```

---

### Auth Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `POST` | `/auth/register` | ❌ | Register a new user account |
| `POST` | `/auth/login` | ❌ | Login and receive a JWT token |
| `GET` | `/auth/me` | ✅ | Get the currently authenticated user |

#### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "token": "<JWT_TOKEN>",
  "user": { "id": 1, "name": "John Doe", "email": "john@example.com" }
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword"
}
```

---

### Profile Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `GET` | `/profile/` | ✅ | Get the authenticated user's profile |
| `PUT` | `/profile/` | ✅ | Create or update the user's profile |

#### Update Profile

```http
PUT /api/profile/
Authorization: Bearer <token>
Content-Type: application/json

{
  "university": "MIT",
  "degree": "B.Sc. Computer Science",
  "year": "3rd Year",
  "target_role": "Full Stack Developer",
  "current_skills": ["Python", "React", "SQL"],
  "github_link": "https://github.com/username",
  "linkedin_link": "https://linkedin.com/in/username"
}
```

---

### Notes Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `GET` | `/notes/` | ✅ | Get all notes for the authenticated user |
| `POST` | `/notes/` | ✅ | Create a new note |
| `GET` | `/notes/<id>` | ✅ | Get a specific note by ID |
| `PUT` | `/notes/<id>` | ✅ | Update an existing note |
| `DELETE` | `/notes/<id>` | ✅ | Delete a note |

#### Create Note

```http
POST /api/notes/
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "React Hooks Cheatsheet",
  "content": "useState, useEffect, useContext..."
}
```

---

### AI Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `POST` | `/ai/career-path` | ✅ | Generate an AI career roadmap |
| `POST` | `/ai/job-trends` | ✅ | Get job market trends and salary data |

#### Generate Career Roadmap

```http
POST /api/ai/career-path
Authorization: Bearer <token>
Content-Type: application/json

{
  "goal": "Machine Learning Engineer"
}
```

**Response:**
```json
{
  "nodes": [ { "id": "1", "data": { "label": "Learn Python" }, "position": { "x": 0, "y": 0 } } ],
  "edges": [ { "id": "e1-2", "source": "1", "target": "2" } ]
}
```

#### Get Job Trends

```http
POST /api/ai/job-trends
Authorization: Bearer <token>
Content-Type: application/json

{
  "target_role": "Data Scientist"
}
```

---

### Resume Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `POST` | `/resume/analyze` | ✅ | Analyze resume text and return a skill match score |

#### Analyze Resume

```http
POST /api/resume/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "resume_text": "Experienced developer skilled in Python, React, and SQL..."
}
```

**Response:**
```json
{
  "score": 82,
  "matched_skills": ["Python", "React"],
  "missing_skills": ["Docker", "Kubernetes"],
  "suggestions": ["Add cloud deployment experience", "Include project metrics"]
}
```

---

### Health Check

```http
GET /api/health
```

**Response:**
```json
{ "status": "healthy" }
```

---

## 🗄️ Database Schema

The application uses SQLite with three tables managed via SQLAlchemy.

### User

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY | Auto-increment ID |
| `email` | VARCHAR(120) | UNIQUE, NOT NULL | User email address |
| `password_hash` | VARCHAR(256) | NOT NULL | Hashed password |
| `name` | VARCHAR(100) | NOT NULL | Display name |
| `created_at` | DATETIME | DEFAULT NOW | Account creation timestamp |

### Profile

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY | Auto-increment ID |
| `user_id` | INTEGER | FK → User.id, UNIQUE | Owner user |
| `university` | VARCHAR(200) | NULLABLE | University name |
| `degree` | VARCHAR(100) | NULLABLE | Degree program |
| `year` | VARCHAR(20) | NULLABLE | Current academic year |
| `target_role` | VARCHAR(100) | NULLABLE | Desired career role |
| `current_skills` | TEXT | NULLABLE | JSON array of skills |
| `github_link` | VARCHAR(200) | NULLABLE | GitHub profile URL |
| `linkedin_link` | VARCHAR(200) | NULLABLE | LinkedIn profile URL |
| `updated_at` | DATETIME | DEFAULT NOW | Last update timestamp |

> Skills are stored as a JSON string, e.g. `["Python", "React", "SQL"]`

### Note

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY | Auto-increment ID |
| `user_id` | INTEGER | FK → User.id | Owner user |
| `title` | VARCHAR(200) | NOT NULL | Note title |
| `content` | TEXT | NULLABLE | Note body |
| `created_at` | DATETIME | DEFAULT NOW | Creation timestamp |
| `updated_at` | DATETIME | DEFAULT NOW | Last edit timestamp |

**Relationships:**
- `User` ↔ `Profile`: one-to-one (cascade delete)
- `User` ↔ `Note`: one-to-many (cascade delete)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature-name`
3. **Commit** your changes: `git commit -m "feat: add your feature"`
4. **Push** to the branch: `git push origin feature/your-feature-name`
5. **Open** a pull request

Please ensure your code follows the existing style and that the backend and frontend both run without errors before submitting.

---

## 📄 License

This project is intended for educational purposes as a lab project. See the repository owner for licensing details.

---

<p align="center">Made with ❤️ for students navigating their career journey</p>

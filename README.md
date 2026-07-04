# DevLearn – Full Stack Web Application

**React + Plain CSS + JavaScript** frontend  
**C# ASP.NET Core 8 Web API** backend  
**SQL Server** database

---

## Project Structure

```
DevLearn/
├── backend/                   ← C# ASP.NET Core Web API
│   ├── Controllers/
│   │   ├── AuthController.cs       POST /api/auth/register, /login, GET /me
│   │   ├── LessonsController.cs    CRUD /api/lessons
│   │   ├── QuizzesController.cs    GET /api/quizzes/lesson/{id}, POST /submit
│   │   └── ProgressController.cs   GET/POST/PUT /api/progress
│   ├── Data/
│   │   └── AppDbContext.cs          EF Core DbContext + seed data
│   ├── DTOs/
│   │   ├── AuthDtos.cs
│   │   ├── LessonDtos.cs
│   │   ├── QuizDtos.cs
│   │   └── ProgressDtos.cs
│   ├── Models/
│   │   ├── User.cs
│   │   ├── Lesson.cs
│   │   ├── Quiz.cs
│   │   ├── UserProgress.cs
│   │   └── QuizResult.cs
│   ├── Migrations/                  EF Core auto-migration files
│   ├── SQL/
│   │   └── CreateDatabase.sql      Manual schema alternative
│   ├── Program.cs                   App startup + DI config
│   ├── appsettings.json             Connection string + JWT settings
│   └── DevLearn.csproj              NuGet dependencies
│
└── frontend/                  ← React + Vite + Plain CSS
    ├── src/
    │   ├── pages/
    │   │   ├── Index.jsx            Home page + lesson viewer
    │   │   ├── Login.jsx            Auth → calls POST /api/auth/login
    │   │   ├── Signup.jsx           Auth → calls POST /api/auth/register
    │   │   ├── Dashboard.jsx        User dashboard
    │   │   ├── Lessons.jsx          All lessons list
    │   │   ├── LessonDetail.jsx     Single lesson + quiz link
    │   │   ├── Quiz.jsx             Interactive quiz
    │   │   ├── ProgressPage.jsx     Progress tracker
    │   │   ├── BackendCode.jsx      C# reference viewer
    │   │   └── NotFound.jsx         404
    │   ├── components/
    │   │   └── Icons.jsx            Inline SVG icons (no lucide-react)
    │   ├── hooks/
    │   │   └── useToast.jsx         Toast notifications
    │   ├── services/
    │   │   └── apiService.js        ← All API calls go here
    │   ├── App.jsx                  Router + ToastProvider
    │   ├── main.jsx                 Entry point
    │   └── index.css                Full plain-CSS design system
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Backend Setup

### 1. Open in Visual Studio 2022
- File → Open → Project/Solution → select `backend/DevLearn.csproj`

### 2. Configure SQL Server connection
Edit `backend/appsettings.json`:
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=DevLearnDB;Trusted_Connection=true;TrustServerCertificate=true;"
}
```

Common server values:
| Environment | Server value |
|---|---|
| SQL Server (default) | `localhost` |
| LocalDB | `(localdb)\mssqllocaldb` |
| SQL Express | `.\SQLEXPRESS` |

### 3. Create the database

**Option A — Automatic** (recommended)  
Just run the app. `Program.cs` calls `db.Database.Migrate()` on startup.

**Option B — Package Manager Console**
```powershell
Update-Database
```

**Option C — Manual SQL**  
Run `backend/SQL/CreateDatabase.sql` in SQL Server Management Studio.

### 4. Run the backend
Press **F5**.

| URL | Description |
|---|---|
| `https://localhost:5001` | API root |
| `https://localhost:5001/swagger` | Swagger UI (test endpoints here) |

---

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register, returns JWT |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | ✓ | Current user info |
| GET | `/api/lessons` | No | All lessons (summary) |
| GET | `/api/lessons/{id}` | No | Lesson detail + quizzes |
| POST | `/api/lessons` | ✓ | Create lesson |
| PUT | `/api/lessons/{id}` | ✓ | Update lesson |
| DELETE | `/api/lessons/{id}` | ✓ | Delete lesson |
| GET | `/api/quizzes/lesson/{lessonId}` | No | Quiz questions |
| POST | `/api/quizzes/submit` | ✓ | Submit answer |
| GET | `/api/quizzes/results` | ✓ | My quiz history |
| GET | `/api/progress` | ✓ | My progress |
| POST | `/api/progress/start/{lessonId}` | ✓ | Start lesson |
| PUT | `/api/progress/complete/{lessonId}` | ✓ | Complete lesson |

**✓ Auth** = requires `Authorization: Bearer <token>` header.

---

## Frontend Setup

### 1. Install and run
```bash
cd frontend
npm install
npm run dev
```
Opens at `http://localhost:3000`

### 2. Point to your backend
If your backend runs on a different URL, edit one line in `frontend/src/services/apiService.js`:
```js
const API_BASE = 'https://localhost:5001/api'
```

---

## JWT Authentication Flow

```
User fills in Login form
     ↓
POST /api/auth/login  { email, password }
     ↓
Backend validates, returns { token, user }
     ↓
Frontend stores:
  localStorage.jwt_token     = "eyJhbGci..."
  localStorage.devlearn_user = { id, fullName, email }
     ↓
Every subsequent API call:
  Authorization: Bearer eyJhbGci...
     ↓
Backend verifies JWT, identifies user from claims
```

---

## Database Schema

```
Users          Id · FullName · Email · PasswordHash · CreatedAt · LastLoginAt
Lessons        Id · Title · Content · Category · OrderIndex · Duration · CodeExample
Quizzes        Id · LessonId(FK) · Question · OptionA-D · CorrectAnswer · Explanation
Progress       Id · UserId(FK) · LessonId(FK) · IsCompleted · StartedAt · CompletedAt
QuizResults    Id · UserId(FK) · QuizId(FK) · Score · TotalQuestions · Percentage · Passed · TakenAt
```

---

## Academic Requirements Met

| Requirement | Implementation |
|---|---|
| React frontend | ✓ React 18 + Vite |
| Plain CSS | ✓ `index.css` — no Tailwind, no CSS framework |
| Plain JavaScript | ✓ `.jsx` files — no TypeScript |
| C# ASP.NET Core Web API | ✓ .NET 8 with full CRUD controllers |
| SQL Server database | ✓ EF Core + SQL Server, seeded with lesson data |
| JWT Authentication | ✓ BCrypt password hashing + JWT tokens |

# DevLearn – Full Stack App

React + Plain CSS frontend · C# ASP.NET Core 8 Web API backend · SQL Server database

---

## Project Structure

```
DevLearn/
├── backend/              ← C# ASP.NET Core Web API
│   ├── Controllers/
│   │   ├── AuthController.cs
│   │   ├── LessonsController.cs
│   │   ├── QuizzesController.cs
│   │   └── ProgressController.cs
│   ├── Data/
│   │   └── AppDbContext.cs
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
│   ├── SQL/
│   │   └── CreateDatabase.sql   ← manual alternative to EF migrations
│   ├── Program.cs
│   ├── appsettings.json
│   └── DevLearn.csproj
│
└── frontend/             ← React + Vite + Plain CSS
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── hooks/
    │   ├── services/
    │   │   └── apiService.js   ← connect frontend to backend here
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Backend Setup (Visual Studio)

### 1. Open the project
- Open Visual Studio 2022
- **File → Open → Project/Solution** → select `DevLearn.csproj`

### 2. Restore NuGet packages
Visual Studio restores them automatically on open, or right-click the solution → **Restore NuGet Packages**

Required packages (already in `.csproj`):
- `Microsoft.EntityFrameworkCore.SqlServer`
- `Microsoft.EntityFrameworkCore.Tools`
- `Microsoft.AspNetCore.Authentication.JwtBearer`
- `BCrypt.Net-Next`
- `Swashbuckle.AspNetCore`

### 3. Configure the connection string
Edit `appsettings.json` — update `DefaultConnection` to match your SQL Server:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR_SERVER;Database=DevLearnDB;Trusted_Connection=true;TrustServerCertificate=true;"
}
```

Common values:
- Local default:   `Server=localhost;...`
- LocalDB:         `Server=(localdb)\\mssqllocaldb;...`
- Named instance:  `Server=.\\SQLEXPRESS;...`

### 4. Run EF Core migrations

Option A — **Package Manager Console** (Tools → NuGet → Package Manager Console):
```powershell
Add-Migration InitialCreate
Update-Database
```

Option B — **.NET CLI** (terminal in project folder):
```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

Option C — **Run the app** — `Program.cs` calls `db.Database.Migrate()` on startup, so the database is created and seeded automatically.

Option D — **Manual SQL** — run `SQL/CreateDatabase.sql` in SSMS.

### 5. Run the backend
Press **F5** (or Ctrl+F5).

The API will be available at:
- `https://localhost:5001` (HTTPS)
- `http://localhost:5000`  (HTTP)
- Swagger UI: `https://localhost:5001/swagger`

---

## API Endpoints

| Method | Route                            | Auth | Description                        |
|--------|----------------------------------|------|------------------------------------|
| POST   | `/api/auth/register`             | No   | Register new user, returns JWT     |
| POST   | `/api/auth/login`                | No   | Login, returns JWT                 |
| GET    | `/api/auth/me`                   | Yes  | Get current user info              |
| GET    | `/api/lessons`                   | No   | List all lessons (summary)         |
| GET    | `/api/lessons/{id}`              | No   | Get lesson detail + quiz questions |
| POST   | `/api/lessons`                   | Yes  | Create new lesson                  |
| PUT    | `/api/lessons/{id}`              | Yes  | Update lesson                      |
| DELETE | `/api/lessons/{id}`              | Yes  | Delete lesson                      |
| GET    | `/api/quizzes/lesson/{lessonId}` | No   | Quiz questions for a lesson        |
| POST   | `/api/quizzes/submit`            | Yes  | Submit answer, get result          |
| GET    | `/api/quizzes/results`           | Yes  | My quiz results                    |
| GET    | `/api/progress`                  | Yes  | My progress summary                |
| POST   | `/api/progress/start/{lessonId}` | Yes  | Mark lesson as started             |
| PUT    | `/api/progress/complete/{id}`    | Yes  | Mark lesson as completed           |

**Auth** = requires `Authorization: Bearer {token}` header.

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App opens at `http://localhost:3000`

### Connect frontend to backend
Edit `src/services/apiService.js`:

```js
const API_BASE = 'https://localhost:5001/api'  // ← your backend URL
```

Then in `Login.jsx` and `Signup.jsx`, replace the `setTimeout` mock with real API calls:

```js
import { login } from '../services/apiService'

// replace the setTimeout block with:
try {
  const result = await login(email, password)
  navigate('/dashboard')
} catch (err) {
  toast({ title: 'Error', description: err.message, variant: 'destructive' })
}
```

---

## JWT Authentication Flow

1. User registers or logs in → backend returns `{ token, user }`
2. Frontend stores token: `localStorage.setItem('jwt_token', token)`
3. Every subsequent API call sends: `Authorization: Bearer <token>`
4. `apiService.js` handles this automatically

---

## Database Schema

```
Users          → Id, FullName, Email, PasswordHash, CreatedAt, LastLoginAt
Lessons        → Id, Title, Content, Category, OrderIndex, Duration, CodeExample
Quizzes        → Id, LessonId (FK), Question, OptionA-D, CorrectAnswer, Explanation
Progress       → Id, UserId (FK), LessonId (FK), IsCompleted, StartedAt, CompletedAt
QuizResults    → Id, UserId (FK), QuizId (FK), Score, TotalQuestions, Percentage, Passed, TakenAt
```

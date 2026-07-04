import { Routes, Route } from 'react-router-dom'
import { ToastProvider } from './hooks/useToast.jsx'
import Index from './pages/Index.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Lessons from './pages/Lessons.jsx'
import LessonDetail from './pages/LessonDetail.jsx'
import Quiz from './pages/Quiz.jsx'
import ProgressPage from './pages/ProgressPage.jsx'
import BackendCode from './pages/BackendCode.jsx'
import NotFound from './pages/NotFound.jsx'
import ResourcesPage from './pages/ResourcesPage.jsx'
import CoursesPage from './pages/CoursesPage.jsx'
import LeaderboardPage from './pages/LeaderboardPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import CertificatePage from './pages/CertificatePage.jsx'
import SearchPage from './pages/SearchPage.jsx'

export default function App() {
    return (
        <ToastProvider>
            <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/lessons" element={<Lessons />} />
                <Route path="/lessons/:id" element={<LessonDetail />} />
                <Route path="/quiz/:id" element={<Quiz />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/backend-code" element={<BackendCode />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/certificate" element={<CertificatePage />} />
                <Route path="/certificate/:id" element={<CertificatePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </ToastProvider>
    )
}
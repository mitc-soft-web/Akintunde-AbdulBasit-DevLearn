import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    Code2, BookOpen, Trophy, Clock, TrendingUp,
    LogOut, ChevronRight, Zap, Target, Award
} from '../components/Icons.jsx'
import { getCurrentUser, logout as apiLogout, getMyProgress, getMyQuizResults, getAllLessons, completeLesson } from '../services/apiService.js'
import useDarkMode from '../hooks/useDarkMode.js'
import useStreak from '../hooks/useStreak.js'
import XpPopup from '../components/XpPopup.jsx'

export default function Dashboard() {
    const [user, setUser] = useState(null)
    const [progress, setProgress] = useState(null)
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(true)
    const [allLessons, setAllLessons] = useState([])
    const [dark, toggleDark] = useDarkMode()
    const { streak, xp, addXp } = useStreak()
    const navigate = useNavigate()
    const [xpPopup, setXpPopup] = useState(null)

    // Timer ref — tracks real seconds spent on this page
    const sessionStartRef = useRef(Date.now())

    useEffect(() => {
        const stored = getCurrentUser()
        if (!stored) { navigate('/login'); return }
        setUser(stored)

        async function loadData() {
            try {
                const [prog, quiz, lessons] = await Promise.all([
                    getMyProgress(),
                    getMyQuizResults(),
                    getAllLessons()
                ])
                setProgress(prog)
                setResults(quiz)
                setAllLessons(lessons || [])

                // XP tracking — 50 XP per completed lesson
                const storedXp = parseInt(localStorage.getItem('devlearn_xp') || '0')
                const expectedXp = (prog?.completedCount ?? 0) * 50
                if (expectedXp > storedXp) {
                    const gained = expectedXp - storedXp
                    localStorage.setItem('devlearn_xp', expectedXp)
                    addXp(gained)
                    setXpPopup(gained)
                }
            } catch (err) {
                console.error('Failed to load:', err)
                // Use safe zero-state — never hardcode lesson counts.
                // The backend is the single source of truth for all progress numbers.
                setProgress({ progress: [], totalLessons: 0, completedCount: 0, percentComplete: 0, totalMinutes: 0 })
                setResults([])
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [navigate])

    function handleLogout() { apiLogout() }

    if (!user || loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <p style={{ color: 'var(--muted-fg)' }}>Loading...</p>
        </div>
    )

    const completedCount = progress?.completedCount ?? 0
    const totalLessons = progress?.totalLessons ?? 60
    const percentComplete = progress?.percentComplete ?? 0
    const totalMinutes = progress?.totalMinutes ?? 0   // ← real backend value
    const quizzesPassed = results.filter(r => r.passed).length

    const completedIds = new Set(
        (progress?.progress ?? []).filter(p => p.isCompleted).map(p => p.lessonId)
    )

    const nextLesson = allLessons.find(l => !completedIds.has(l.id)) ?? allLessons[0]
    const lastCompleted = [...allLessons].reverse().find(l => completedIds.has(l.id))

    // Format minutes nicely: 90 → "1h 30m", 45 → "45 min"
    function formatTime(mins) {
        if (!mins || mins === 0) return '0 min'
        if (mins < 60) return `${mins} min`
        const h = Math.floor(mins / 60)
        const m = mins % 60
        return m > 0 ? `${h}h ${m}m` : `${h}h`
    }

    return (
        <div className="page">
            <header className="navbar">
                <div className="container">
                    <div className="navbar-row">
                        <Link to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
                            <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #2563eb, #0ea5e9)' }}>
                                <Code2 />
                            </div>
                            <span className="brand-name" style={{ background: 'linear-gradient(135deg, #2563eb, #0ea5e9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                DevLearn
                            </span>
                        </Link>
                        <nav className="nav-links">
                            <Link to="/lessons" className="btn btn-ghost btn-sm"><BookOpen /> Lessons</Link>
                            <Link to="/courses" className="btn btn-ghost btn-sm">📚 Courses</Link>
                            <Link to="/leaderboard" className="btn btn-ghost btn-sm">🏆 Leaderboard</Link>
                            <Link to="/resources" className="btn btn-ghost btn-sm">🔬 Resources</Link>
                            <Link to="/search" className="btn btn-ghost btn-sm">🔍 Search</Link>
                            <Link to="/progress" className="btn btn-ghost btn-sm"><TrendingUp /> Progress</Link>
                            <Link to="/profile" className="btn btn-ghost btn-sm">👤 Profile</Link>
                            <button className="dark-toggle" onClick={toggleDark} title="Toggle dark mode">
                                {dark ? '☀️' : '🌙'}
                            </button>
                            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                                <LogOut /> Sign Out
                            </button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad">
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '.4rem' }}>
                        Welcome back, <span className="gradient-text">{user.fullName || user.name || user.email}</span>! 👋
                    </h1>
                    <p style={{ color: 'var(--muted-fg)' }}>Continue where you left off.</p>
                </div>

                {/* Resume Banner */}
                {lastCompleted && completedCount < totalLessons && (
                    <div className="resume-banner">
                        <div className="resume-banner-text">
                            <div className="resume-banner-title">▶️ Resume Learning</div>
                            <div className="resume-banner-sub">
                                Last studied: <strong>{lastCompleted.title}</strong> · Next up: <strong>{nextLesson?.title}</strong>
                            </div>
                        </div>
                        <Link to={`/lessons/${nextLesson?.id}`} className="resume-btn">
                            Continue <ChevronRight />
                        </Link>
                    </div>
                )}

                {completedCount === totalLessons && totalLessons > 0 && (
                    <div className="resume-banner" style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}>
                        <div className="resume-banner-text">
                            <div className="resume-banner-title">🎉 Course Complete!</div>
                            <div className="resume-banner-sub">You've finished all lessons. Get your certificate!</div>
                        </div>
                        <Link to="/certificate" className="resume-btn" style={{ color: '#16a34a' }}>
                            Get Certificate 🏆
                        </Link>
                    </div>
                )}

                {/* Stats Row */}
                <div className="stats-row" style={{ marginBottom: '2rem' }}>
                    {[
                        { icon: <BookOpen />, cls: 'stat-icon-primary', label: 'Lessons Done', val: `${completedCount}/${totalLessons}` },
                        { icon: <Trophy />, cls: 'stat-icon-accent', label: 'Quizzes Passed', val: quizzesPassed },
                        { icon: <Clock />, cls: 'stat-icon-success', label: 'Duration', val: formatTime(totalMinutes) },
                        { icon: <Zap />, cls: 'stat-icon-warning', label: 'Day Streak', val: streak > 0 ? `${streak} 🔥` : '0' },
                        { icon: <Zap />, cls: 'stat-icon-primary', label: 'Total XP', val: `${xp} ⚡` },
                    ].map(s => (
                        <div key={s.label} className="card stat-card">
                            <div className="stat-header">
                                <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
                                <span className="stat-label">{s.label}</span>
                            </div>
                            <div className="stat-value">{s.val}</div>
                        </div>
                    ))}
                </div>

                {/* Overall Progress — from backend */}
                <div className="card card-pad" style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
                        <span style={{ fontWeight: 600 }}>Overall Progress</span>
                        <span style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '.875rem' }}>{percentComplete}% Complete</span>
                    </div>
                    <div className="progress-track h-md">
                        <div className="progress-fill" style={{ width: `${percentComplete}%` }} />
                    </div>
                    <p style={{ fontSize: '.8125rem', color: 'var(--muted-fg)', marginTop: '.5rem' }}>
                        {totalLessons - completedCount} lessons remaining
                    </p>
                </div>

                <div className="grid-3">
                    <div>
                        <div className="sec-header">
                            <h2 className="sec-title">Your Lessons</h2>
                            <Link to="/lessons" className="btn btn-ghost btn-sm">View All <ChevronRight /></Link>
                        </div>
                        <div className="lesson-list">
                            {allLessons.map(l => {
                                const done = completedIds.has(l.id)
                                // Get real duration for this lesson from progress data
                                const lessonProgress = (progress?.progress ?? []).find(p => p.lessonId === l.id)
                                const mins = lessonProgress?.durationMinutes ?? 0
                                return (
                                    <Link key={l.id} to={`/lessons/${l.id}`} className="lesson-row">
                                        <div className="lr-left">
                                            <div className={`lr-num ${done ? 'done' : 'todo'}`}>
                                                {done ? '✓' : l.id}
                                            </div>
                                            <div>
                                                <div className="lr-title">{l.title}</div>
                                                <div className="lr-meta">
                                                    {l.category} · {done && mins > 0 ? formatTime(mins) : l.duration}
                                                </div>
                                            </div>
                                        </div>
                                        <span className="lr-arrow"><ChevronRight /></span>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>

                    <div className="stack">
                        <div className="card widget">
                            <div className="widget-title">
                                <Target style={{ color: 'var(--primary)' }} /> Next Up
                            </div>
                            {nextLesson && (
                                <div style={{ padding: '.75rem', background: 'var(--primary-dim)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--primary-ring)' }}>
                                    <p style={{ fontWeight: 500, fontSize: '.875rem' }}>{nextLesson.title}</p>
                                    <p style={{ fontSize: '.75rem', color: 'var(--muted-fg)', marginTop: '.25rem' }}>
                                        {nextLesson.category} · {nextLesson.duration}
                                    </p>
                                    <Link to={`/lessons/${nextLesson.id}`} className="btn btn-primary btn-sm btn-full" style={{ marginTop: '.75rem' }}>
                                        Start Lesson
                                    </Link>
                                </div>
                            )}
                        </div>

                        <div className="card widget">
                            <div className="widget-title">
                                <Award style={{ color: 'var(--accent)' }} /> Achievements
                            </div>
                            <div className="stack">
                                {[
                                    { e: '🎯', n: 'First Lesson', d: 'Complete your first lesson', earned: completedCount >= 1 },
                                    { e: '🔥', n: 'Halfway There', d: 'Complete 30 lessons', earned: completedCount >= 30 },
                                    { e: '🏆', n: 'Course Complete', d: 'Finish all 60 lessons', earned: completedCount >= 60 },
                                ].map(a => (
                                    <div key={a.n} className="ach-item" style={{ opacity: a.earned ? 1 : 0.4 }}>
                                        <span className="ach-emoji">{a.e}</span>
                                        <div>
                                            <div className="ach-name">{a.n}</div>
                                            <div className="ach-desc">{a.d}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="card widget">
                            <div className="widget-title">📝 Quick Quiz</div>
                            <p style={{ fontSize: '.875rem', color: 'var(--muted-fg)', marginBottom: '.75rem' }}>
                                Test your knowledge on completed lessons
                            </p>
                            <Link to="/quiz/1" className="btn btn-outline btn-sm btn-full">Take Quiz</Link>
                        </div>
                    </div>
                </div>
            </main>
            {xpPopup && <XpPopup amount={xpPopup} onDone={() => setXpPopup(null)} />}
        </div>
    )
}
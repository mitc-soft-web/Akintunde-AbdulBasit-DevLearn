import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Code2, TrendingUp, BookOpen, Trophy, Clock, Target, Award, LogOut } from '../components/Icons.jsx'
import { getCurrentUser, logout as apiLogout, getMyProgress, getMyQuizResults } from '../services/apiService.js'
export default function ProgressPage() {
    const [progress, setProgress] = useState(null)
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(true)
    const user = getCurrentUser()

    useEffect(() => {
        async function loadData() {
            try {
                const [prog, quiz] = await Promise.all([
                    getMyProgress(),
                    getMyQuizResults()
                ])
                setProgress(prog)
                setResults(quiz)
            } catch (err) {
                console.error('Failed to load progress:', err)
                setProgress({ progress: [], totalLessons: 8, completedCount: 0, percentComplete: 0 })
                setResults([])
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [])

    const allLessons = [
        { id: 1, title: 'Introduction to Components', category: 'Basics' },
        { id: 2, title: 'Understanding State', category: 'Basics' },
        { id: 3, title: 'Working with Props', category: 'Basics' },
        { id: 4, title: 'Event Handling', category: 'Intermediate' },
        { id: 5, title: 'React Hooks Deep Dive', category: 'Intermediate' },
        { id: 6, title: 'Styling Components', category: 'Basics' },
        { id: 7, title: 'React Router & Navigation', category: 'Intermediate' },
        { id: 8, title: 'Forms & Validation', category: 'Advanced' },
    ]

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <p style={{ color: 'var(--muted-fg)' }}>Loading progress...</p>
        </div>
    )

    const completedCount = progress?.completedCount ?? 0
    const totalLessons = progress?.totalLessons ?? 8
    const percentComplete = progress?.percentComplete ?? 0
    const quizzesPassed = results.filter(r => r.passed).length

    const completedIds = new Set(
        (progress?.progress ?? []).filter(p => p.isCompleted).map(p => p.lessonId)
    )

    const startedIds = new Set(
        (progress?.progress ?? []).map(p => p.lessonId)
    )

    const badges = [
        { name: 'First Step', icon: '🎯', desc: 'Completed your first lesson', earned: completedCount >= 1 },
        { name: 'Quiz Master', icon: '🧠', desc: 'Passed at least one quiz', earned: quizzesPassed >= 1 },
        { name: 'Halfway There', icon: '🏃', desc: 'Complete 4 lessons', earned: completedCount >= 4 },
        { name: 'Course Complete', icon: '🏆', desc: 'Finish all 8 lessons', earned: completedCount >= 8 },
        { name: 'Perfect Score', icon: '💎', desc: '100% on all quizzes', earned: false },
    ]

    return (
        <div className="page">
            <header className="navbar">
                <div className="container">
                    <div className="navbar-row">
                        <Link to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
                            <div className="brand-icon"><Code2 /></div>
                            <span className="brand-name">DevLearn</span>
                        </Link>
                        <nav className="nav-links">
                            <Link to="/resources" className="btn btn-ghost btn-sm">📚 Resources</Link>
                            <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>
                            <Link to="/lessons" className="btn btn-ghost btn-sm">Lessons</Link>
                            <button className="btn btn-outline btn-sm" onClick={apiLogout}>
                                <LogOut /> Sign Out
                            </button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad">
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '.4rem' }}>Your Progress</h1>
                <p style={{ color: 'var(--muted-fg)', marginBottom: '2rem' }}>Track your learning journey and achievements</p>

                <div className="grid-5" style={{ marginBottom: '2rem' }}>
                    {[
                        { icon: <BookOpen />, cls: 'stat-icon-primary', label: 'Lessons', val: `${completedCount}/${totalLessons}` },
                        { icon: <Trophy />, cls: 'stat-icon-accent', label: 'Quizzes Passed', val: quizzesPassed },
                        { icon: <Target />, cls: 'stat-icon-primary', label: 'Avg Score', val: results.length > 0 ? `${Math.round(results.reduce((a, r) => a + r.percentage, 0) / results.length)}%` : '0%' },
                        { icon: <Clock />, cls: 'stat-icon-success', label: 'Time Spent', val: `${completedCount * 20} min` },
                        { icon: <TrendingUp />, cls: 'stat-icon-warning', label: 'Day Streak', val: completedCount > 0 ? `${completedCount} 🔥` : '0' },
                    ].map(s => (
                        <div key={s.label} className="card stat-card">
                            <div className="stat-header">
                                <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
                            </div>
                            <div className="stat-value">{s.val}</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>

                <div className="card card-pad" style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
                        <span style={{ fontWeight: 600 }}>Course Completion</span>
                        <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '.875rem' }}>{percentComplete}%</span>
                    </div>
                    <div className="progress-track h-lg">
                        <div className="progress-fill" style={{ width: `${percentComplete}%` }} />
                    </div>
                    <p style={{ fontSize: '.8125rem', color: 'var(--muted-fg)', marginTop: '.5rem' }}>
                        {totalLessons - completedCount} more lessons to go!
                    </p>
                </div>

                <div className="grid-3">

                    <div>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1rem' }}>Lesson Progress</h2>
                        <div className="stack">
                            {allLessons.map((l, i) => {
                                const done = completedIds.has(l.id)
                                const started = startedIds.has(l.id) && !done
                                return (
                                    <div key={l.id} className={`progress-lesson ${done ? 'pl-done' : started ? 'pl-current' : 'pl-locked'}`}>
                                        <div className={`pl-circle ${done ? 'done' : started ? 'current' : 'locked'}`}>
                                            {done ? '✓' : started ? '▶' : '🔒'}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 500, fontSize: '.9375rem' }}>{l.title}</div>
                                            <div style={{ fontSize: '.8rem', color: 'var(--muted-fg)' }}>
                                                {done ? 'Completed' : started ? 'In Progress' : 'Not started'}
                                            </div>
                                        </div>
                                        {done && results.find(r => r.lessonId === l.id) && (
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontWeight: 700, color: 'var(--primary)' }}>
                                                    {results.find(r => r.lessonId === l.id)?.percentage}%
                                                </div>
                                                <div style={{ fontSize: '.75rem', color: 'var(--muted-fg)' }}>Quiz Score</div>
                                            </div>
                                        )}
                                        {started && (
                                            <Link to={`/lessons/${l.id}`} className="btn btn-primary btn-sm">Continue</Link>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
                            <Award style={{ color: 'var(--accent)' }} /> Badges
                        </h2>
                        <div className="stack">
                            {badges.map(b => (
                                <div key={b.name} className={`badge-row ${b.earned ? '' : 'locked'}`}>
                                    <span className="badge-emoji">{b.icon}</span>
                                    <div>
                                        <div style={{ fontWeight: 500, fontSize: '.875rem' }}>{b.name}</div>
                                        <div style={{ fontSize: '.75rem', color: 'var(--muted-fg)' }}>{b.desc}</div>
                                    </div>
                                    {b.earned && <span className="badge-earned">Earned ✓</span>}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>
        </div>
    )
}
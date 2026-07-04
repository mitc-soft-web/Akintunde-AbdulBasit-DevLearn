import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Code2, BookOpen, Clock, ChevronRight, Search, LogOut } from '../components/Icons.jsx'
import { getCurrentUser, logout as apiLogout, getMyProgress, getAllLessons } from '../services/apiService.js'
import useDarkMode from '../hooks/useDarkMode.js'

const FILTERS = ['all', 'basics', 'intermediate', 'advanced', 'completed', 'incomplete']

export default function Lessons() {
    const [dark, toggleDark] = useDarkMode()
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')
    const [completedIds, setCompletedIds] = useState(new Set())
    const [allLessons, setAllLessons] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadData() {
            try {
                const token = localStorage.getItem('jwt_token')
                if (!token) { setLoading(false); return }

                const [lessonsData, progressData] = await Promise.all([
                    getAllLessons(),
                    getMyProgress()
                ])

                setAllLessons(lessonsData || [])

                const ids = new Set(
                    (progressData?.progress ?? [])
                        .filter(p => p.isCompleted)
                        .map(p => p.lessonId)
                )
                setCompletedIds(ids)
            } catch (err) {
                console.error('Could not load data:', err)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [])

    const lessons = allLessons.map(l => ({
        ...l,
        completed: completedIds.has(l.id)
    }))

    const visible = lessons.filter(l => {
        const matchSearch = l.title.toLowerCase().includes(search.toLowerCase())
        const matchFilter =
            filter === 'all' ? true :
                filter === 'completed' ? l.completed :
                    filter === 'incomplete' ? !l.completed :
                        l.category.toLowerCase() === filter
        return matchSearch && matchFilter
    })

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
                            <Link to="/resources" className="btn btn-ghost btn-sm">📚 Resources</Link>
                            <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>
                            <Link to="/progress" className="btn btn-ghost btn-sm">Progress</Link>
                            <button className="dark-toggle" onClick={toggleDark} title="Toggle dark mode">
                                {dark ? '☀️' : '🌙'}
                            </button>
                            <button className="btn btn-outline btn-sm" onClick={apiLogout}>
                                <LogOut /> Sign Out
                            </button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad">
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '.4rem' }}>All Lessons</h1>
                    <p style={{ color: 'var(--muted-fg)' }}>Master web development one lesson at a time</p>
                </div>

                <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
                    <div style={{ position: 'relative', maxWidth: '420px' }}>
                        <span style={{ position: 'absolute', left: '.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-fg)', display: 'flex', pointerEvents: 'none' }}>
                            <Search />
                        </span>
                        <input type="text" className="form-input"
                            style={{ paddingLeft: '2.5rem' }}
                            placeholder="Search lessons..."
                            value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="filter-bar">
                        {FILTERS.map(f => (
                            <button key={f}
                                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
                                style={{ textTransform: 'capitalize' }}
                                onClick={() => setFilter(f)}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {loading && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted-fg)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
                        Loading lessons...
                    </div>
                )}

                <div className="lessons-grid">
                    {visible.map(l => (
                        <Link key={l.id} to={`/lessons/${l.id}`} className="lesson-card">
                            <div className="lc-top">
                                <span className={`badge ${l.completed ? 'badge-primary' : 'badge-muted'}`}>
                                    {l.completed ? '✓ Completed' : l.category}
                                </span>
                                <span className="lc-dur"><Clock /> {l.duration}</span>
                            </div>
                            <div className="lc-title">{l.title}</div>
                            <div className="lc-desc">{l.description || l.content?.split('\n')[0]}</div>
                            <div className="lc-cta">
                                {l.completed ? 'Review Lesson' : 'Start Lesson'}
                                <ChevronRight />
                            </div>
                        </Link>
                    ))}
                </div>

                {visible.length === 0 && !loading && (
                    <div className="empty-state">
                        <BookOpen />
                        <p>No lessons found matching your search.</p>
                    </div>
                )}
            </main>
        </div>
    )
}
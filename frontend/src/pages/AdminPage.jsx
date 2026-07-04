import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCurrentUser, logout as apiLogout, getAdminStats, getAdminUsers, deleteUser, toggleAdmin } from '../services/apiService.js'

export default function AdminPage() {
    const [stats, setStats] = useState(null)
    const [users, setUsers] = useState([])
    const [activeTab, setActiveTab] = useState('overview')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [time, setTime] = useState(new Date())
    const navigate = useNavigate()

    useEffect(() => {
        const user = getCurrentUser()
        if (!user || !user.isAdmin) { navigate('/login'); return }
        async function load() {
            try {
                const [s, u] = await Promise.all([getAdminStats(), getAdminUsers()])
                setStats(s)
                setUsers(u.filter(x => !x.isAdmin))
            } catch (err) { setError(err.message) }
            finally { setLoading(false) }
        }
        load()
        const timer = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [navigate])

    async function handleDelete(id, name) {
        if (!window.confirm(`Delete student "${name}"? This cannot be undone.`)) return
        try {
            await deleteUser(id)
            setUsers(u => u.filter(x => x.id !== id))
        } catch (err) { alert(err.message) }
    }

    async function handleToggleAdmin(id) {
        try {
            await toggleAdmin(id)
            setUsers(u => u.map(x => x.id === id ? { ...x, isAdmin: !x.isAdmin } : x))
        } catch (err) { alert(err.message) }
    }

    const greeting = () => {
        const h = new Date().getHours()
        if (h < 12) return 'Good Morning'
        if (h < 17) return 'Good Afternoon'
        return 'Good Evening'
    }

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#0f1117' }}>
            <p style={{ color: '#888' }}>Loading admin panel...</p>
        </div>
    )

    if (error) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#0f1117' }}>
            <div style={{ textAlign: 'center' }}>
                <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>Access Denied</h2>
                <p style={{ color: '#888', marginBottom: '1rem' }}>{error}</p>
                <Link to="/login" style={{ color: '#3b82f6' }}>Go to Login</Link>
            </div>
        </div>
    )

    const adminUser = getCurrentUser()
    const totalLessons = stats?.totalLessons ?? 60
    const TABS = ['overview', 'students']

    return (
        <div style={{ minHeight: '100vh', background: '#0f1117', color: '#e2e8f0', fontFamily: 'inherit' }}>

            {/* Navbar */}
            <header style={{ background: '#1a1d2e', borderBottom: '1px solid #2d3748', padding: '0 2rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
                <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '.6rem', textDecoration: 'none' }}>
                    <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1rem' }}>D</div>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'white' }}>DevLearn</span>
                    <span style={{ background: '#ef4444', color: 'white', fontSize: '.65rem', fontWeight: 700, padding: '.15rem .45rem', borderRadius: '4px', letterSpacing: '.05em' }}>ADMIN</span>
                </Link>
                <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/leaderboard" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '.875rem', display: 'flex', alignItems: 'center', gap: '.35rem' }}>🏆 Leaderboard</Link>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg,#f59e0b,#ef4444)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, cursor: 'pointer' }}>
                        {adminUser?.fullName?.charAt(0) ?? 'A'}
                    </div>
                    <button onClick={apiLogout} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', padding: '.45rem 1rem', cursor: 'pointer', fontSize: '.875rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '.4rem' }}>
                        ↪ Sign Out
                    </button>
                </nav>
            </header>

            <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>

                {/* Welcome banner */}
                <div style={{ background: 'linear-gradient(135deg,#1e40af,#7c3aed)', borderRadius: '16px', padding: '2rem', marginBottom: '2rem', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', background: 'rgba(255,255,255,.05)', borderRadius: '50%' }} />
                    <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: '.35rem', fontSize: '.9rem' }}>{greeting()}, {adminUser?.fullName} 👋</p>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'white', marginBottom: '.5rem' }}>Welcome back to DevLearn</h1>
                    <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '.9rem', marginBottom: '1rem' }}>Here's what's happening on your platform today.</p>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', background: 'rgba(255,255,255,.15)', borderRadius: '8px', padding: '.4rem .85rem', fontSize: '.8rem', color: 'white' }}>
                        🕐 {time.toLocaleTimeString()} · {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </div>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '.5rem', marginBottom: '2rem', background: '#1a1d2e', padding: '.4rem', borderRadius: '10px', width: 'fit-content' }}>
                    {TABS.map(t => (
                        <button key={t} onClick={() => setActiveTab(t)}
                            style={{
                                padding: '.5rem 1.25rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
                                fontWeight: 600, fontSize: '.875rem', textTransform: 'capitalize',
                                background: activeTab === t ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'transparent',
                                color: activeTab === t ? 'white' : '#94a3b8',
                                transition: 'all .2s'
                            }}>{t === 'students' ? '👥 Students' : '📊 Overview'}
                        </button>
                    ))}
                </div>

                {/* Overview Tab */}
                {activeTab === 'overview' && stats && (
                    <div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
                            {[
                                { label: 'Total Students', val: users.length, icon: '👥', color: '#3b82f6', sub: 'Registered learners' },
                                { label: 'Active Lessons', val: totalLessons, icon: '📚', color: '#8b5cf6', sub: 'Published content' },
                                { label: 'Total XP Earned', val: stats.totalXP ?? 0, icon: '⭐', color: '#f59e0b', sub: 'Across all students' },
                            ].map(s => (
                                <div key={s.label} style={{ background: '#1a1d2e', borderRadius: '12px', padding: '1.5rem', borderLeft: `4px solid ${s.color}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                        <p style={{ color: '#94a3b8', fontSize: '.875rem' }}>{s.label}</p>
                                        <span style={{ fontSize: '1.5rem' }}>{s.icon}</span>
                                    </div>
                                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '.25rem' }}>{s.val}</p>
                                    <p style={{ fontSize: '.75rem', color: '#64748b' }}>{s.sub}</p>
                                </div>
                            ))}
                        </div>

                        <div style={{ background: '#1a1d2e', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem' }}>
                            <h2 style={{ fontWeight: 700, marginBottom: '1.25rem', color: 'white' }}>Quick Actions</h2>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <button onClick={() => setActiveTab('students')}
                                    style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', color: 'white', border: 'none', borderRadius: '10px', padding: '.65rem 1.25rem', cursor: 'pointer', fontWeight: 600, fontSize: '.875rem', display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                                    👥 Student Dashboard
                                </button>
                                <Link to="/leaderboard"
                                    style={{ background: '#1e293b', color: '#e2e8f0', border: '1px solid #2d3748', borderRadius: '10px', padding: '.65rem 1.25rem', textDecoration: 'none', fontWeight: 600, fontSize: '.875rem', display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                                    🏆 View Leaderboard
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Students Tab */}
                {activeTab === 'students' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div>
                                <h2 style={{ fontWeight: 700, fontSize: '1.25rem', color: 'white' }}>Registered Students</h2>
                                <p style={{ color: '#94a3b8', fontSize: '.875rem', marginTop: '.25rem' }}>{users.length} students enrolled</p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1.25rem' }}>
                            {users.map((u, i) => (
                                <div key={u.id} style={{ background: '#1a1d2e', borderRadius: '16px', padding: '1.5rem', border: '1px solid #2d3748', transition: 'border-color .2s' }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = '#3b82f6'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = '#2d3748'}>

                                    {/* Student header */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: `linear-gradient(135deg,${['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i % 5]},${['#8b5cf6', '#ec4899', '#3b82f6', '#ef4444', '#f59e0b'][i % 5]})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1.25rem', flexShrink: 0 }}>
                                            {u.profilePhoto
                                                ? <img src={`http://localhost:5050${u.profilePhoto}`} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                                                : u.fullName?.charAt(0).toUpperCase()
                                            }
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <p style={{ fontWeight: 700, color: 'white', fontSize: '1rem', marginBottom: '.15rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.fullName}</p>
                                            <p style={{ color: '#64748b', fontSize: '.8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.email}</p>
                                        </div>
                                        <span style={{ background: '#0f3460', color: '#3b82f6', fontSize: '.7rem', fontWeight: 700, padding: '.2rem .5rem', borderRadius: '6px', flexShrink: 0 }}>#{i + 1}</span>
                                    </div>

                                    {/* Stats grid */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem', marginBottom: '1.25rem' }}>
                                        {[
                                            { label: 'Lessons Done', val: u.lessonsCompleted ?? 0, icon: '📚' },
                                            { label: 'Quizzes Passed', val: u.quizzesPassed ?? 0, icon: '✅' },
                                            { label: 'Total Quizzes', val: u.totalQuizzesTaken ?? 0, icon: '📝' },
                                            { label: 'Avg Score', val: `${u.averageScore ?? 0}%`, icon: '🎯' },
                                            { label: 'XP Points', val: u.totalPoints ?? 0, icon: '⭐' },
                                            { label: 'Joined', val: new Date(u.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), icon: '📅' },
                                        ].map(s => (
                                            <div key={s.label} style={{ background: '#0f1117', borderRadius: '8px', padding: '.75rem', textAlign: 'center' }}>
                                                <div style={{ fontSize: '1.1rem', marginBottom: '.25rem' }}>{s.icon}</div>
                                                <div style={{ fontWeight: 700, color: 'white', fontSize: '.95rem' }}>{s.val}</div>
                                                <div style={{ color: '#64748b', fontSize: '.7rem', marginTop: '.15rem' }}>{s.label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Progress bar */}
                                    <div style={{ marginBottom: '1.25rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.4rem' }}>
                                            <span style={{ color: '#94a3b8', fontSize: '.75rem' }}>Course Progress</span>
                                            <span style={{ color: '#3b82f6', fontSize: '.75rem', fontWeight: 600 }}>
                                                {Math.round(((u.lessonsCompleted ?? 0) / totalLessons) * 100)}%
                                            </span>
                                        </div>
                                        <div style={{ background: '#0f1117', borderRadius: '99px', height: '6px', overflow: 'hidden' }}>
                                            <div style={{
                                                width: `${Math.round(((u.lessonsCompleted ?? 0) / totalLessons) * 100)}%`,
                                                height: '100%',
                                                background: 'linear-gradient(90deg,#3b82f6,#8b5cf6)',
                                                borderRadius: '99px',
                                                transition: 'width .5s'
                                            }} />
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '.4rem' }}>
                                            <span style={{ color: '#64748b', fontSize: '.7rem' }}>
                                                {u.lessonsCompleted ?? 0}/{totalLessons} lessons
                                            </span>
                                            <span style={{ color: '#f59e0b', fontSize: '.7rem', fontWeight: 600 }}>
                                                ⭐ {u.totalPoints ?? 0} XP
                                            </span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div style={{ display: 'flex', gap: '.5rem' }}>
                                        <button onClick={() => handleDelete(u.id, u.fullName)}
                                            style={{ flex: 1, background: 'rgba(239,68,68,.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,.3)', borderRadius: '8px', padding: '.5rem', cursor: 'pointer', fontSize: '.8rem', fontWeight: 600 }}>
                                            🗑 Remove
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {users.length === 0 && (
                                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div>
                                    <p>No students registered yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { logout as apiLogout, getLeaderboard, getCurrentUser } from '../services/apiService.js'
import useDarkMode from '../hooks/useDarkMode.js'

export default function LeaderboardPage() {
    const [leaders, setLeaders] = useState([])
    const [loading, setLoading] = useState(true)
    const currentUser = getCurrentUser()
    const [dark, toggleDark] = useDarkMode()

    useEffect(() => {
        getLeaderboard()
            .then(data => setLeaders(data))
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [])

    const medals = ['🥇', '🥈', '🥉']

    const rankShadows = [
        '0 4px 15px rgba(245,158,11,0.2)',  // Gold
        '0 4px 15px rgba(148,163,184,0.2)', // Silver
        '0 4px 15px rgba(205,127,50,0.2)',  // Bronze
    ]

    const rankBorders = ['#f59e0b', '#94a3b8', '#cd7f32']
    const rankBgs = [
        dark ? 'rgba(245,158,11,0.08)' : 'rgba(245,158,11,0.06)',
        dark ? 'rgba(148,163,184,0.08)' : 'rgba(148,163,184,0.06)',
        dark ? 'rgba(205,127,50,0.08)' : 'rgba(205,127,50,0.06)',
    ]

    const bg = dark ? '#0f1117' : '#f1f5f9'
    const cardBg = dark ? '#1a1d2e' : '#ffffff'
    const textMain = dark ? '#e2e8f0' : '#1e293b'
    const textSub = dark ? '#94a3b8' : '#64748b'
    const border = dark ? '#2d3748' : '#e2e8f0'
    const navBg = dark ? '#1a1d2e' : '#ffffff'

    return (
        <div style={{ minHeight: '100vh', background: bg, color: textMain, fontFamily: 'inherit', transition: 'background .3s' }}>

            {/* Navbar */}
            <header style={{ background: navBg, borderBottom: `1px solid ${border}`, padding: '0 2rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: dark ? 'none' : '0 1px 8px rgba(0,0,0,.08)' }}>
                <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '.6rem', textDecoration: 'none' }}>
                    <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1rem' }}>D</div>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem', color: textMain }}>DevLearn</span>
                </Link>
                <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {currentUser?.isAdmin && (
                        <Link to="/admin" style={{ color: textSub, textDecoration: 'none', fontSize: '.875rem' }}>← Back to Admin</Link>
                    )}
                    <button onClick={toggleDark} style={{ background: 'transparent', border: `1px solid ${border}`, borderRadius: '8px', padding: '.4rem .75rem', cursor: 'pointer', fontSize: '1rem', color: textMain }}>
                        {dark ? '☀️' : '🌙'}
                    </button>
                    <button onClick={apiLogout} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', padding: '.45rem 1rem', cursor: 'pointer', fontSize: '.875rem', fontWeight: 600 }}>
                        ↪ Sign Out
                    </button>
                </nav>
            </header>

            <main style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>

                {/* Hero banner */}
                <div style={{ background: 'linear-gradient(135deg,#1e40af,#7c3aed)', borderRadius: '16px', padding: '3rem 2rem', marginBottom: '2.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden', boxShadow: '0 4px 12px rgba(124,58,237,0.15)' }}>
                    <div style={{ position: 'absolute', top: '-60px', left: '-60px', width: '200px', height: '200px', background: 'rgba(255,255,255,.05)', borderRadius: '50%' }} />
                    <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', width: '160px', height: '160px', background: 'rgba(255,255,255,.05)', borderRadius: '50%' }} />
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏆</div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '.5rem' }}>Community Leaderboard</h1>
                    <p style={{ color: 'rgba(255,255,255,.75)', marginBottom: '1.25rem' }}>Top students ranked by lessons completed and quiz performance</p>
                    <div style={{ display: 'inline-block', background: 'rgba(255,255,255,.15)', borderRadius: '99px', padding: '.35rem 1rem', fontSize: '.875rem', color: 'white' }}>
                        {leaders.length} students competing
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: textSub }}>
                        <p>Loading leaderboard...</p>
                    </div>
                ) : leaders.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: textSub }}>
                        <p>No students yet. Be the first to complete a lesson!</p>
                    </div>
                ) : (
                    <>
                        {/* Top 3 podium */}
                        {leaders.length >= 1 && (
                            <div style={{ marginBottom: '2.5rem' }}>
                                <p style={{ color: '#f59e0b', fontWeight: 700, fontSize: '.8rem', letterSpacing: '.1em', marginBottom: '1.5rem' }}>🏅 TOP PERFORMERS</p>
                                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(leaders.length, 3)},1fr)`, gap: '1.25rem' }}>
                                    {leaders.slice(0, 3).map((leader, i) => {
                                        const isMe = leader.id === currentUser?.id
                                        return (
                                            <div key={leader.id} style={{
                                                background: rankBgs[i] ?? cardBg,
                                                border: `2px solid ${isMe ? '#3b82f6' : rankBorders[i] ?? border}`,
                                                borderRadius: '16px',
                                                padding: '1.75rem 1.5rem',
                                                textAlign: 'center',
                                                position: 'relative',
                                                boxShadow: isMe
                                                    ? '0 0 30px rgba(59,130,246,0.4)'
                                                    : rankShadows[i] ?? 'none',
                                                transition: 'transform .2s, box-shadow .2s',
                                                cursor: 'default'
                                            }}
                                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)' }}
                                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
                                            >
                                                {isMe && (
                                                    <div style={{ position: 'absolute', top: '.6rem', right: '.6rem', background: '#3b82f6', color: 'white', fontSize: '.65rem', fontWeight: 700, padding: '.15rem .45rem', borderRadius: '4px' }}>YOU</div>
                                                )}
                                                <div style={{ fontSize: '2rem', marginBottom: '.75rem' }}>{medals[i]}</div>
                                                <div style={{
                                                    width: '60px', height: '60px', borderRadius: '50%',
                                                    background: `linear-gradient(135deg,${['#f59e0b', '#94a3b8', '#cd7f32'][i]},${['#ef4444', '#64748b', '#92400e'][i]})`,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    color: 'white', fontWeight: 700, fontSize: '1.5rem',
                                                    margin: '0 auto .75rem', overflow: 'hidden',
                                                    boxShadow: 'none'
                                                }}>
                                                    {leader.profilePhoto
                                                        ? <img src={`http://localhost:5050${leader.profilePhoto}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                        : leader.fullName?.charAt(0).toUpperCase()
                                                    }
                                                </div>
                                                <p style={{ fontWeight: 700, color: textMain, marginBottom: '.25rem', fontSize: '1rem' }}>{leader.fullName}</p>
                                                <p style={{ color: textSub, fontSize: '.8rem', marginBottom: '1rem' }}>{leader.lessonsCompleted} lessons</p>
                                                <div style={{
                                                    background: i === 0 ? 'rgba(245,158,11,.2)' : dark ? '#0f1117' : '#f1f5f9',
                                                    borderRadius: '8px', padding: '.6rem',
                                                    color: i === 0 ? '#f59e0b' : textSub,
                                                    fontWeight: 700, fontSize: '1.1rem',
                                                    border: `1px solid ${i === 0 ? 'rgba(245,158,11,.3)' : border}`
                                                }}>
                                                    {leader.totalPoints} pts
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Full rankings table */}
                        <div style={{ background: cardBg, borderRadius: '16px', overflow: 'hidden', border: `1px solid ${border}`, boxShadow: dark ? 'none' : '0 4px 20px rgba(0,0,0,.08)' }}>
                            <div style={{ padding: '1rem 1.5rem', borderBottom: `1px solid ${border}`, display: 'grid', gridTemplateColumns: '60px 1fr 100px 100px 100px', gap: '1rem', fontSize: '.75rem', fontWeight: 700, color: textSub, textTransform: 'uppercase', letterSpacing: '.05em' }}>
                                <span>Rank</span>
                                <span>Student</span>
                                <span style={{ textAlign: 'center' }}>Lessons</span>
                                <span style={{ textAlign: 'center' }}>Avg Score</span>
                                <span style={{ textAlign: 'center' }}>XP</span>
                            </div>
                            {leaders.map((leader, i) => {
                                const isMe = leader.id === currentUser?.id
                                const rowShadow = i < 3 ? rankShadows[i] : 'none'
                                return (
                                    <div key={leader.id} style={{
                                        display: 'grid', gridTemplateColumns: '60px 1fr 100px 100px 100px',
                                        gap: '1rem', padding: '1rem 1.5rem', alignItems: 'center',
                                        borderBottom: `1px solid ${border}`,
                                        background: isMe
                                            ? dark ? 'rgba(59,130,246,.1)' : 'rgba(59,130,246,.05)'
                                            : i < 3
                                                ? rankBgs[i]
                                                : 'transparent',
                                        borderLeft: isMe ? '3px solid #3b82f6' : i < 3 ? `3px solid ${rankBorders[i]}` : '3px solid transparent',
                                        boxShadow:  'none',
                                        transition: 'background .2s'
                                    }}>
                                        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: i < 3 ? rankBorders[i] : textSub, textAlign: 'center' }}>
                                            {i < 3 ? medals[i] : `#${i + 1}`}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                                            <div style={{
                                                width: '40px', height: '40px', borderRadius: '50%',
                                                background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: 'white', fontWeight: 700, fontSize: '1rem',
                                                flexShrink: 0, overflow: 'hidden',
                                                boxShadow: i < 3 ? rankShadows[i] : 'none'
                                            }}>
                                                {leader.profilePhoto
                                                    ? <img src={`http://localhost:5050${leader.profilePhoto}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    : leader.fullName?.charAt(0).toUpperCase()
                                                }
                                            </div>
                                            <div>
                                                <p style={{ fontWeight: 600, color: textMain, fontSize: '.9rem' }}>
                                                    {leader.fullName}
                                                    {isMe && <span style={{ marginLeft: '.4rem', color: '#3b82f6', fontSize: '.75rem' }}>(You)</span>}
                                                </p>
                                                <p style={{ color: textSub, fontSize: '.75rem' }}>{leader.quizzesPassed} quizzes passed</p>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'center', fontWeight: 700, color: textMain }}>{leader.lessonsCompleted}</div>
                                        <div style={{ textAlign: 'center', fontWeight: 700, color: leader.avgScore >= 75 ? '#10b981' : leader.avgScore >= 50 ? '#f59e0b' : textSub }}>
                                            {leader.avgScore}%
                                        </div>
                                        <div style={{ textAlign: 'center', fontWeight: 700, color: '#f59e0b' }}>{leader.totalPoints}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Code2, LogOut } from '../components/Icons.jsx'
import {
    getCurrentUser, logout as apiLogout,
    getProfile, updateProfile, changePassword, uploadPhoto,
    getMyProgress, getMyQuizResults, getMyCertificates
} from '../services/apiService.js'

export default function ProfilePage() {
    const [profile, setProfile] = useState(null)
    const [progress, setProgress] = useState(null)
    const [results, setResults] = useState([])
    const [certs, setCerts] = useState([])
    const [activeTab, setActiveTab] = useState('info')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [msg, setMsg] = useState(null)

    // Edit form state
    const [fullName, setFullName] = useState('')
    const [bio, setBio] = useState('')

    // Password form state
    const [currentPw, setCurrentPw] = useState('')
    const [newPw, setNewPw] = useState('')
    const [confirmPw, setConfirmPw] = useState('')

    const fileRef = useRef()
    const navigate = useNavigate()

    useEffect(() => {
        const user = getCurrentUser()
        if (!user) { navigate('/login'); return }

        async function load() {
            try {
                const [prof, prog, quiz, cert] = await Promise.all([
                    getProfile(), getMyProgress(), getMyQuizResults(), getMyCertificates()
                ])
                setProfile(prof)
                setProgress(prog)
                setResults(quiz)
                setCerts(cert)
                setFullName(prof.fullName)
                setBio(prof.bio ?? '')
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [navigate])

    function showMsg(text, type = 'ok') {
        setMsg({ text, type })
        setTimeout(() => setMsg(null), 3000)
    }

    async function handleSaveProfile(e) {
        e.preventDefault()
        setSaving(true)
        try {
            await updateProfile({ fullName, bio })
            setProfile(p => ({ ...p, fullName, bio }))
            const stored = JSON.parse(localStorage.getItem('devlearn_user') || '{}')
            localStorage.setItem('devlearn_user', JSON.stringify({ ...stored, fullName }))
            showMsg('Profile updated successfully!')
        } catch (err) { showMsg(err.message, 'err') }
        finally { setSaving(false) }
    }

    async function handleChangePassword(e) {
        e.preventDefault()
        if (newPw !== confirmPw) { showMsg('Passwords do not match', 'err'); return }
        if (newPw.length < 6) { showMsg('Password must be at least 6 characters', 'err'); return }
        setSaving(true)
        try {
            await changePassword({ currentPassword: currentPw, newPassword: newPw })
            setCurrentPw(''); setNewPw(''); setConfirmPw('')
            showMsg('Password changed successfully!')
        } catch (err) { showMsg(err.message, 'err') }
        finally { setSaving(false) }
    }

    async function handlePhotoUpload(e) {
        const file = e.target.files[0]
        if (!file) return
        setSaving(true)
        try {
            const data = await uploadPhoto(file)
            setProfile(p => ({ ...p, profilePhoto: data.photoUrl }))
            showMsg('Photo updated!')
        } catch (err) { showMsg(err.message, 'err') }
        finally { setSaving(false) }
    }

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <p style={{ color: 'var(--muted-fg)' }}>Loading profile...</p>
        </div>
    )

    const completedCount = progress?.completedCount ?? 0
    const percentComplete = progress?.percentComplete ?? 0
    const avgScore = results.length > 0
        ? Math.round(results.reduce((a, r) => a + r.percentage, 0) / results.length)
        : 0
    const TABS = ['info', 'password', 'stats', 'badges', 'certificates']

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
                            <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>
                            <button className="btn btn-outline btn-sm" onClick={apiLogout}><LogOut /> Sign Out</button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad" style={{ maxWidth: '760px' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '2rem' }}>👤 My Profile</h1>

                {/* Profile header */}
                <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '90px', height: '90px', borderRadius: '50%',
                            background: 'var(--primary-dim)', border: '3px solid var(--primary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            overflow: 'hidden', fontSize: '2rem'
                        }}>
                            {profile?.profilePhoto
                                ? <img src={`http://localhost:5000${profile.profilePhoto}`} alt="avatar"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                : profile?.fullName?.charAt(0).toUpperCase()
                            }
                        </div>
                        <button onClick={() => fileRef.current.click()}
                            style={{
                                position: 'absolute', bottom: 0, right: 0,
                                width: '28px', height: '28px', borderRadius: '50%',
                                background: 'var(--primary)', color: '#fff',
                                border: 'none', cursor: 'pointer', fontSize: '.9rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>✏️</button>
                        <input ref={fileRef} type="file" accept="image/*"
                            style={{ display: 'none' }} onChange={handlePhotoUpload} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <h2 style={{ fontWeight: 700, fontSize: '1.25rem' }}>{profile?.fullName}</h2>
                        <p style={{ color: 'var(--muted-fg)', fontSize: '.9rem' }}>{profile?.email}</p>
                        {profile?.bio && <p style={{ marginTop: '.5rem', fontSize: '.875rem' }}>{profile.bio}</p>}
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                        {[
                            { val: completedCount, label: 'Lessons' },
                            { val: `${avgScore}%`, label: 'Avg Score' },
                            { val: certs.length, label: 'Certificates' },
                        ].map(s => (
                            <div key={s.label} style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{s.val}</div>
                                <div style={{ fontSize: '.75rem', color: 'var(--muted-fg)' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Toast message */}
                {msg && (
                    <div style={{
                        padding: '.75rem 1rem', borderRadius: 'var(--radius-sm)',
                        marginBottom: '1rem', fontWeight: 500, fontSize: '.875rem',
                        background: msg.type === 'ok' ? 'var(--success-dim)' : 'var(--danger-dim)',
                        color: msg.type === 'ok' ? 'var(--success)' : 'var(--danger)',
                        border: `1px solid ${msg.type === 'ok' ? 'var(--success-ring)' : 'var(--danger-ring)'}`
                    }}>
                        {msg.type === 'ok' ? '✅' : '❌'} {msg.text}
                    </div>
                )}

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    {TABS.map(t => (
                        <button key={t} onClick={() => setActiveTab(t)}
                            className={`btn btn-sm ${activeTab === t ? 'btn-primary' : 'btn-outline'}`}
                            style={{ textTransform: 'capitalize' }}>{t}
                        </button>
                    ))}
                </div>

                {/* Info Tab */}
                {activeTab === 'info' && (
                    <div className="card card-pad">
                        <h2 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Edit Profile</h2>
                        <form onSubmit={handleSaveProfile} className="form-stack">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input className="form-input" value={fullName}
                                    onChange={e => setFullName(e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Bio (optional)</label>
                                <textarea className="form-input"
                                    value={bio} onChange={e => setBio(e.target.value)}
                                    placeholder="Tell us a little about yourself..."
                                    style={{ minHeight: '100px', resize: 'vertical' }} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input className="form-input" value={profile?.email} disabled
                                    style={{ opacity: .6, cursor: 'not-allowed' }} />
                                <span style={{ fontSize: '.75rem', color: 'var(--muted-fg)' }}>Email cannot be changed</span>
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </form>
                    </div>
                )}

                {/* Password Tab */}
                {activeTab === 'password' && (
                    <div className="card card-pad">
                        <h2 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Change Password</h2>
                        <form onSubmit={handleChangePassword} className="form-stack">
                            <div className="form-group">
                                <label className="form-label">Current Password</label>
                                <input type="password" className="form-input" value={currentPw}
                                    onChange={e => setCurrentPw(e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">New Password</label>
                                <input type="password" className="form-input" value={newPw}
                                    onChange={e => setNewPw(e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Confirm New Password</label>
                                <input type="password" className="form-input" value={confirmPw}
                                    onChange={e => setConfirmPw(e.target.value)} required />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Changing...' : 'Change Password'}
                            </button>
                        </form>
                    </div>
                )}

                {/* Stats Tab */}
                {activeTab === 'stats' && (
                    <div className="stack">
                        <div className="card card-pad">
                            <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>Learning Statistics</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                {[
                                    { label: 'Course Progress', val: `${percentComplete}%` },
                                    { label: 'Lessons Completed', val: `${completedCount}/8` },
                                    { label: 'Quizzes Taken', val: results.length },
                                    { label: 'Average Quiz Score', val: `${avgScore}%` },
                                    { label: 'Quizzes Passed', val: results.filter(r => r.passed).length },
                                    { label: 'Member Since', val: new Date(profile?.createdAt).toLocaleDateString() },
                                ].map(s => (
                                    <div key={s.label} style={{ padding: '1rem', background: 'var(--muted)', borderRadius: 'var(--radius-sm)' }}>
                                        <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary)' }}>{s.val}</div>
                                        <div style={{ fontSize: '.8rem', color: 'var(--muted-fg)', marginTop: '.25rem' }}>{s.label}</div>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.5rem' }}>
                                    <span style={{ fontWeight: 600 }}>Overall Progress</span>
                                    <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{percentComplete}%</span>
                                </div>
                                <div className="progress-track h-md">
                                    <div className="progress-fill" style={{ width: `${percentComplete}%` }} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {/* Badges Tab */}
                {activeTab === 'badges' && (
                    <div className="card card-pad">
                        <h2 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>🏅 My Badges</h2>
                        <p style={{ color: 'var(--muted-fg)', fontSize: '.875rem', marginBottom: '1.5rem' }}>
                            Earn badges by completing lessons, quizzes, and hitting streaks.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem' }}>
                            {[
                                { e: '🎯', name: 'First Step', desc: 'Complete 1 lesson', earned: completedCount >= 1 },
                                { e: '📚', name: 'Bookworm', desc: 'Complete 3 lessons', earned: completedCount >= 3 },
                                { e: '🔥', name: 'On Fire', desc: 'Complete 5 lessons', earned: completedCount >= 5 },
                                { e: '🏆', name: 'Graduate', desc: 'Complete all lessons', earned: completedCount >= 8 },
                                { e: '🧠', name: 'Quiz Master', desc: 'Pass 3 quizzes', earned: results.filter(r => r.passed).length >= 3 },
                                { e: '⚡', name: 'XP Hunter', desc: 'Earn 100 XP', earned: parseInt(localStorage.getItem('devlearn_xp') || '0') >= 100 },
                                { e: '🌙', name: 'Night Owl', desc: 'Enable dark mode', earned: localStorage.getItem('devlearn_dark') === 'true' },
                                { e: '✍️', name: 'Note Taker', desc: 'Save a lesson note', earned: Object.keys(localStorage).some(k => k.startsWith('lesson-notes-')) },
                            ].map(b => (
                                <div key={b.name} style={{
                                    background: b.earned ? 'var(--primary-dim)' : 'var(--muted)',
                                    border: `2px solid ${b.earned ? 'var(--primary)' : 'var(--border)'}`,
                                    borderRadius: '12px',
                                    padding: '1rem',
                                    textAlign: 'center',
                                    opacity: b.earned ? 1 : 0.45,
                                    transition: 'all 0.2s',
                                }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{b.e}</div>
                                    <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.25rem' }}>{b.name}</div>
                                    <div style={{ fontSize: '0.72rem', color: 'var(--muted-fg)' }}>{b.desc}</div>
                                    {b.earned && (
                                        <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 700 }}>
                                            ✅ Earned
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Certificates Tab */}
                {activeTab === 'certificates' && (
                    <div>
                        {certs.length === 0 ? (
                            <div className="card card-pad" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎓</div>
                                <h3 style={{ fontWeight: 700, marginBottom: '.5rem' }}>No certificates yet</h3>
                                <p style={{ color: 'var(--muted-fg)', marginBottom: '1.5rem' }}>
                                    Complete a full course to earn your certificate!
                                </p>
                                <Link to="/courses" className="btn btn-primary btn-sm">Browse Courses</Link>
                            </div>
                        ) : (
                            <div className="stack">
                                {certs.map(cert => (
                                    <div key={cert.id} className="card card-pad"
                                        style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ fontSize: '3rem' }}>🎓</div>
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ fontWeight: 700 }}>{cert.courseName}</h3>
                                            <p style={{ color: 'var(--muted-fg)', fontSize: '.875rem' }}>
                                                Issued on {new Date(cert.issuedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <Link to={`/certificate/${cert.id}`} className="btn btn-primary btn-sm">
                                            View Certificate
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    )
}
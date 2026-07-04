import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Code2, Eye, EyeOff, UserPlus } from '../components/Icons.jsx'
import { useToast } from '../hooks/useToast.jsx'
import { register } from '../services/apiService.js'
import useDarkMode from '../hooks/useDarkMode.js'

export default function Signup() {
    const [dark, toggleDark] = useDarkMode()
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const { toast } = useToast()
    const navigate = useNavigate()

    async function handleSignup(e) {
        e.preventDefault()

        if (password !== confirmPassword) {
            toast({ title: 'Error', description: 'Passwords do not match.', variant: 'destructive' })
            return
        }
        if (password.length < 6) {
            toast({ title: 'Error', description: 'Password must be at least 6 characters.', variant: 'destructive' })
            return
        }

        setLoading(true)
        try {
            await register(fullName, email, password)
            toast({ title: 'Account created!', description: 'Welcome to DevLearn.' })
            navigate('/dashboard')
        } catch (err) {
            toast({ title: 'Registration failed', description: err.message, variant: 'destructive' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-wrap">

                <div className="auth-logo">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <Link to="/" className="auth-logo-link">
                            <div className="brand-icon"><Code2 /></div>
                            <span className="brand-name">DevLearn</span>
                        </Link>
                        <button className="dark-toggle" onClick={toggleDark} title="Toggle dark mode">
                            {dark ? '☀️' : '🌙'}
                        </button>
                    </div>
                    <h1 className="auth-title">Create Your Account</h1>
                    <p className="auth-subtitle">Start your web development journey today</p>
                </div>
                <div className="auth-form-card">
                    <form onSubmit={handleSignup} className="form-stack">
                        <div className="form-group">
                            <label className="form-label" htmlFor="fullName">Full Name</label>
                            <input id="fullName" type="text" className="form-input"
                                placeholder="John Doe"
                                value={fullName} onChange={e => setFullName(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email Address</label>
                            <input id="email" type="email" className="form-input"
                                placeholder="you@example.com"
                                value={email} onChange={e => setEmail(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="password">Password</label>
                            <div className="input-wrap">
                                <input id="password" type={showPassword ? 'text' : 'password'}
                                    className="form-input"
                                    placeholder="At least 6 characters"
                                    value={password} onChange={e => setPassword(e.target.value)} required />
                                <button type="button" className="input-eye"
                                    onClick={() => setShowPassword(v => !v)}>
                                    {showPassword ? <EyeOff /> : <Eye />}
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
                            <input id="confirmPassword" type="password" className="form-input"
                                placeholder="Re-enter your password"
                                value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
                        </div>

                        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                            {loading ? 'Creating account…' : <><UserPlus /> Create Account</>}
                        </button>
                    </form>

                    <p className="auth-foot">
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
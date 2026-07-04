import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Code2, Eye, EyeOff, LogIn } from '../components/Icons.jsx'
import { useToast } from '../hooks/useToast.jsx'
import { login } from '../services/apiService.js'
import useDarkMode from '../hooks/useDarkMode.js'

export default function Login() {
    const [dark, toggleDark] = useDarkMode()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const { toast } = useToast()
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        setLoading(true)
        try {
            const data = await login(email, password)
            toast({ title: 'Welcome back!', description: 'You have successfully logged in.' })

            if (data.user?.isAdmin) {
                navigate('/admin')
            } else {
                navigate('/dashboard')
            }
        } catch (err) {
            toast({ title: 'Login failed', description: err.message, variant: 'destructive' })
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
                    <h1 className="auth-title">Welcome Back</h1>
                    <p className="auth-subtitle">Sign in to continue your learning journey</p>
                </div>

                <div className="auth-form-card">
                    <form onSubmit={handleLogin} className="form-stack">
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
                                    placeholder="Enter your password"
                                    value={password} onChange={e => setPassword(e.target.value)} required />
                                <button type="button" className="input-eye"
                                    onClick={() => setShowPassword(v => !v)}>
                                    {showPassword ? <EyeOff /> : <Eye />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                            {loading ? 'Signing in…' : <><LogIn /> Sign In</>}
                        </button>
                    </form>

                    <p className="auth-foot">
                        Don&apos;t have an account?{' '}
                        <Link to="/signup" className="auth-link">Sign up free</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
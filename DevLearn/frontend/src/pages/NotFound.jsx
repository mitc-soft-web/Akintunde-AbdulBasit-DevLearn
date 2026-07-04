import { useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'

export default function NotFound() {
  const location = useLocation()

  useEffect(() => {
    console.error('404 – route not found:', location.pathname)
  }, [location.pathname])

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--muted)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>404</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--muted-fg)', marginBottom: '1rem' }}>
          Oops! Page not found
        </p>
        <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
          Return to Home
        </Link>
      </div>
    </div>
  )
}

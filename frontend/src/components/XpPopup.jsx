import { useEffect, useState } from 'react'

export default function XpPopup({ amount, onDone }) {
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        const t = setTimeout(() => {
            setVisible(false)
            onDone?.()
        }, 1500)
        return () => clearTimeout(t)
    }, [])

    if (!visible) return null

    return (
        <div style={{
            position: 'fixed',
            top: '80px',
            right: '24px',
            zIndex: 9999,
            background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
            color: 'white',
            fontWeight: 800,
            fontSize: '1.2rem',
            padding: '10px 20px',
            borderRadius: '999px',
            boxShadow: '0 4px 20px rgba(37,99,235,0.4)',
            animation: 'xpFloat 1.5s ease-out forwards',
            pointerEvents: 'none',
        }}>
            ⚡ +{amount} XP
        </div>
    )
}
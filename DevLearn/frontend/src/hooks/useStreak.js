import { useState, useEffect } from 'react'

export default function useStreak() {
    const [streak, setStreak] = useState(0)
    const [xp, setXp] = useState(0)

    useEffect(() => {
        const today = new Date().toDateString()
        const lastActive = localStorage.getItem('devlearn_last_active')
        const yesterday = new Date(Date.now() - 86400000).toDateString()
        const storedStreak = parseInt(localStorage.getItem('devlearn_streak') || '0')
        const storedXp = parseInt(localStorage.getItem('devlearn_xp') || '0')

        // Always load current XP first
        setXp(storedXp)

        if (lastActive === today) {
            setStreak(storedStreak)
        } else if (lastActive === yesterday) {
            const newStreak = storedStreak + 1
            setStreak(newStreak)
            localStorage.setItem('devlearn_streak', newStreak)
            localStorage.setItem('devlearn_last_active', today)
        } else {
            setStreak(1)
            localStorage.setItem('devlearn_streak', 1)
            localStorage.setItem('devlearn_last_active', today)
        }
    }, [])

    function addXp(amount) {
        setXp(prev => {
            const newXp = prev + amount
            localStorage.setItem('devlearn_xp', newXp)
            return newXp
        })
    }

    return { streak, xp, addXp }
}
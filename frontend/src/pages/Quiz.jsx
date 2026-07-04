import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Code2, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from '../components/Icons.jsx'
import { getQuizzesByLesson, submitQuizAnswer, submitDynamicAnswer } from '../services/apiService.js'
import useDarkMode from '../hooks/useDarkMode.js'

export default function Quiz() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [dark, toggleDark] = useDarkMode()

    const [questions, setQuestions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [current, setCurrent] = useState(0)
    const [selected, setSelected] = useState(null)
    const [answered, setAnswered] = useState(false)
    const [result, setResult] = useState(null)
    const [score, setScore] = useState(0)
    const [complete, setComplete] = useState(false)
    const [submitting, setSubmitting] = useState(false)

    async function loadQuestions() {
        setLoading(true)
        setError(null)
        setCurrent(0)
        setSelected(null)
        setAnswered(false)
        setResult(null)
        setScore(0)
        setComplete(false)

        // Always clear any stale token before fetching a fresh quiz session.
        // A leftover token from a previous attempt would cause "expired token" errors.
        localStorage.removeItem('quiz_token_' + id)

        try {
            const resp = await getQuizzesByLesson(id)
            const data = resp?.questions ?? []
            if (!data || data.length === 0) {
                setError('No questions found for this lesson yet.')
            } else {
                setQuestions(data)
                // Store the fresh server-issued token for answer grading.
                if (resp.token) localStorage.setItem('quiz_token_' + id, resp.token)
            }
        } catch {
            setError('Failed to load quiz. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { loadQuestions() }, [id])

    async function handleAnswer(idx) {
        if (answered || submitting) return
        setSelected(idx)
        setSubmitting(true)

        try {
            const q = questions[current]
            let res
            // if q.id === 0 this is a dynamic question; submit to dynamic endpoint
            if (!q.id || q.id === 0) {
                const token = localStorage.getItem('quiz_token_' + id)
                res = await submitDynamicAnswer(token, current, idx, parseInt(id))
            } else {
                res = await submitQuizAnswer(q.id, idx)
            }

            setResult(res)
            setAnswered(true)
            if (res.isCorrect) setScore(s => s + 1)
        } catch {
            setResult({ isCorrect: false, explanation: 'Could not submit answer.' })
            setAnswered(true)
        } finally {
            setSubmitting(false)
        }
    }

    function handleNext() {
        if (current < questions.length - 1) {
            setCurrent(c => c + 1)
            setSelected(null)
            setAnswered(false)
            setResult(null)
        } else {
            setComplete(true)
        }
    }

    function handleRestart() {
        // reload questions to get a fresh dynamic set
        loadQuestions()
    }

    const q = questions[current]
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0
    const opts = q ? [q.optionA, q.optionB, q.optionC, q.optionD] : []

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
                            <button className="dark-toggle" onClick={toggleDark} title="Toggle dark mode">
                                {dark ? '☀️' : '🌙'}
                            </button>
                            <Link to="/lessons" className="btn btn-ghost btn-sm">Lessons</Link>
                            <Link to="/dashboard" className="btn btn-outline btn-sm">Dashboard</Link>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad" style={{ maxWidth: '680px' }}>

                {/* Loading */}
                {loading && (
                    <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--muted-fg)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
                        <p>Loading quiz questions...</p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div style={{ textAlign: 'center', padding: '4rem' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📭</div>
                        <p style={{ color: 'var(--muted-fg)', marginBottom: '1.5rem' }}>{error}</p>
                        <Link to="/lessons" className="btn btn-primary">Back to Lessons</Link>
                    </div>
                )}

                {/* Quiz in progress */}
                {!loading && !error && !complete && q && (
                    <>
                        <div style={{ marginBottom: '2rem' }}>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '.5rem' }}>
                                Lesson {id} Quiz
                            </h1>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontSize: '.875rem', color: 'var(--muted-fg)' }}>
                                    Question {current + 1} of {questions.length}
                                </span>
                                <div className="progress-track h-sm" style={{ flex: 1 }}>
                                    <div className="progress-fill"
                                        style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
                                </div>
                                <span style={{ fontSize: '.875rem', color: 'var(--primary)', fontWeight: 600 }}>
                                    {score} correct
                                </span>
                            </div>
                        </div>

                        <div className="card card-pad" style={{ marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '1.4rem' }}>
                                {q.question}
                            </h2>
                            <div className="stack">
                                {opts.map((opt, i) => {
                                    let cls = 'quiz-option'
                                    if (answered && result) {
                                        if (i === result.correctAnswer) cls += ' correct'
                                        else if (i === selected && !result.isCorrect) cls += ' incorrect'
                                    }
                                    return (
                                        <button key={i} className={cls}
                                            onClick={() => handleAnswer(i)}
                                            disabled={answered || submitting}>
                                            <div className="qo-inner">
                                                <span className="qo-letter">{String.fromCharCode(65 + i)}</span>
                                                <span>{opt}</span>
                                                {answered && result && i === result.correctAnswer && (
                                                    <span className="qo-icon" style={{ color: 'var(--success)' }}>
                                                        <CheckCircle2 />
                                                    </span>
                                                )}
                                                {answered && result && i === selected && !result.isCorrect && (
                                                    <span className="qo-icon" style={{ color: 'var(--danger)' }}>
                                                        <XCircle />
                                                    </span>
                                                )}
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {submitting && (
                            <p style={{ textAlign: 'center', color: 'var(--muted-fg)', marginBottom: '1rem' }}>
                                Checking answer...
                            </p>
                        )}

                        {answered && result && (
                            <div className={`quiz-explain ${result.isCorrect ? 'ok' : 'bad'}`}
                                style={{ marginBottom: '1.25rem' }}>
                                <p style={{ fontWeight: 600, marginBottom: '.25rem' }}>
                                    {result.isCorrect ? '✅ Correct!' : '❌ Incorrect'}
                                </p>
                                <p style={{ fontSize: '.875rem', color: 'var(--muted-fg)' }}>
                                    {result.explanation}
                                </p>
                            </div>
                        )}

                        {answered && (
                            <button className="btn btn-primary btn-full" onClick={handleNext}>
                                {current < questions.length - 1
                                    ? <>Next Question <ArrowRight /></>
                                    : <>See Results <Trophy /></>}
                            </button>
                        )}
                    </>
                )}

                {/* Results */}
                {!loading && !error && complete && (
                    <div className="quiz-results">
                        <div className="quiz-trophy"><Trophy /></div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '.4rem' }}>
                            Quiz Complete!
                        </h1>
                        <p style={{ color: 'var(--muted-fg)', marginBottom: '1.5rem' }}>
                            Lesson {id} Quiz
                        </p>

                        <div className="quiz-score-box">
                            <div className="quiz-pct" style={{
                                color: pct >= 75 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)'
                            }}>
                                {pct}%
                            </div>
                            <p style={{ color: 'var(--muted-fg)', fontSize: '.9rem' }}>
                                {score} out of {questions.length} correct
                            </p>
                            <div style={{ marginTop: '1rem', fontWeight: 600 }}>
                                {pct >= 75
                                    ? <span style={{ color: 'var(--success)' }}>🎉 Great job! You passed!</span>
                                    : pct >= 50
                                        ? <span style={{ color: 'var(--warning)' }}>📚 Good effort — review the lesson!</span>
                                        : <span style={{ color: 'var(--danger)' }}>💪 Keep practising — you'll get there!</span>}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button className="btn btn-outline" onClick={handleRestart}>
                                <RotateCcw /> Retry Quiz
                            </button>
                            <Link to={`/lessons/${id}`} className="btn btn-ghost">
                                Back to Lesson
                            </Link>
                            <Link to="/lessons" className="btn btn-primary">
                                All Lessons
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}
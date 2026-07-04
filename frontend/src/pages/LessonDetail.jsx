import { useEffect, useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Code2, ArrowLeft, ArrowRight, CheckCircle2, BookOpen } from '../components/Icons.jsx'
import { useToast } from '../hooks/useToast.jsx'
import { completeLesson, startLesson, getLesson, getAllLessons } from '../services/apiService.js'
import LessonResources from '../components/LessonResources.jsx'
import BookmarkButton from '../components/BookmarkButton'
import LessonNotes from '../components/LessonNotes'
import LessonComments from '../components/LessonComments'
import LessonRating from '../components/LessonRating'
import useDarkMode from '../hooks/useDarkMode.js'


export default function LessonDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { toast } = useToast()
    const [dark, toggleDark] = useDarkMode()
    const [lesson, setLesson] = useState(null)
    const [allLessons, setAllLessons] = useState([])
    const [loading, setLoading] = useState(true)
    const startTimeRef = useRef(Date.now())


    useEffect(() => {
        async function load() {
            try {
                const [lessonData, allData] = await Promise.all([
                    getLesson(id),
                    getAllLessons()
                ])
                setLesson(lessonData)
                setAllLessons(allData || [])
                if (lessonData) {
                    startLesson(lessonData.id).catch(() => { })
                }
            } catch (err) {
                console.error('Failed to load lesson:', err)
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [id])

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <p style={{ color: 'var(--muted-fg)' }}>Loading lesson...</p>
        </div>
    )

    if (!lesson) return (
        <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="empty-state">
                <BookOpen />
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '.5rem 0' }}>Lesson Not Found</h2>
                <Link to="/lessons" className="btn btn-primary btn-sm">Back to Lessons</Link>
            </div>
        </div>
    )

    // Figure out prev/next from the ordered list
    const sorted = [...allLessons].sort((a, b) => a.orderIndex - b.orderIndex)
    const currentIdx = sorted.findIndex(l => l.id === lesson.id)
    const prevLesson = currentIdx > 0 ? sorted[currentIdx - 1] : null
    const nextLesson = currentIdx < sorted.length - 1 ? sorted[currentIdx + 1] : null

    // Parse content — stored as newline-separated paragraphs
    const contentParagraphs = lesson.content?.split('\n').filter(Boolean) || []

    // Reading time
    const wordCount = lesson.content?.split(' ').length || 0
    const readingTime = Math.ceil(wordCount / 200)

    async function handleComplete() {
        const durationMinutes = Math.round((Date.now() - startTimeRef.current) / 60000)
        try {
            await completeLesson(lesson.id, durationMinutes)
        } catch (err) {
            console.error('Could not save progress:', err)
        }
        toast({ title: 'Lesson Completed! 🎉', description: `You finished "${lesson.title}"` })
        navigate(nextLesson ? `/lessons/${nextLesson.id}` : '/dashboard')
    }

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
                            <Link to="/lessons" className="btn btn-outline btn-sm">All Lessons</Link>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad" style={{ maxWidth: '860px' }}>
                <div className="breadcrumb">
                    <Link to="/lessons">Lessons</Link> /
                    <span>{lesson.category}</span> /
                    <span style={{ color: 'var(--fg)' }}>{lesson.title}</span>
                </div>

                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '.35rem' }}>
                    {lesson.title}
                </h1>
                <p style={{ color: 'var(--muted-fg)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    Category: {lesson.category} · Lesson {lesson.orderIndex} of {sorted.length}
                    <span className="reading-time">⏱️ {readingTime} min read</span>
                </p>

                {/* Content paragraphs */}
                <div className="stack" style={{ marginBottom: '2rem' }}>
                    {contentParagraphs.map((p, i) => (
                        <div key={i} className="card content-block">
                            <p style={{ whiteSpace: 'pre-line', lineHeight: 1.8 }}>{p}</p>
                        </div>
                    ))}
                </div>

                {/* Code example */}
                {lesson.codeExample && (
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1rem' }}>💻 Code Example</h2>
                        <div className="code-block">
                            <pre><code>{lesson.codeExample}</code></pre>
                        </div>
                    </div>
                )}

                {/* Nav + Bookmark */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', gap: '.75rem' }}>
                        {prevLesson
                            ? <Link to={`/lessons/${prevLesson.id}`} className="btn btn-outline btn-sm">
                                <ArrowLeft /> Previous
                            </Link>
                            : <div />}
                        <BookmarkButton lessonId={lesson.id} />
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={handleComplete}>
                        <CheckCircle2 />
                        {nextLesson ? 'Complete & Next' : 'Complete Course'}
                        {nextLesson && <ArrowRight />}
                    </button>
                </div>

                {/* Resources */}
                <LessonResources lessonTitle={lesson.title} />

                {/* Quiz hint */}
                <div className="quiz-hint" style={{ marginTop: '2rem' }}>
                    <p style={{ fontSize: '.875rem', color: 'var(--muted-fg)', marginBottom: '.75rem' }}>
                        Ready to test your knowledge?
                    </p>
                    <Link to={`/quiz/${lesson.id}`} className="btn btn-outline btn-sm">
                        Take Quiz on {lesson.title}
                    </Link>
                </div>

                {/* Rating */}
                <LessonRating lessonId={lesson.id} />

                {/* Notes */}
                <LessonNotes lessonId={lesson.id} />

                {/* Comments */}
                <LessonComments lessonId={lesson.id} />
            </main>
        </div>
    )
}
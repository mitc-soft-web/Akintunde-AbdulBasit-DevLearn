import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Code2, LogOut, BookOpen, Clock } from '../components/Icons.jsx'
import { logout as apiLogout, getCourses } from '../services/apiService.js'

async function fetchDevToArticles(tag, perPage = 12) {
    try {
        const res = await fetch(`https://dev.to/api/articles?tag=${tag}&per_page=${perPage}&top=1`)
        const data = await res.json()
        return data.map(a => ({
            id: a.id,
            title: a.title,
            description: a.description,
            url: a.url,
            cover: a.cover_image ?? a.social_image,
            author: a.user.name,
            avatar: a.user.profile_image_90,
            readTime: a.reading_time_minutes,
            tags: a.tag_list,
            reactions: a.positive_reactions_count,
            publishedAt: a.published_at
        }))
    } catch (err) {
        console.error('Dev.to fetch failed:', err)
        return []
    }
}

export default function CoursesPage() {
    const [courses, setCourses] = useState([])
    const [selected, setSelected] = useState(null)
    const [articles, setArticles] = useState([])
    const [loadingCourses, setLoadingCourses] = useState(true)
    const [loadingArticles, setLoadingArticles] = useState(false)
    const [search, setSearch] = useState('')

    useEffect(() => {
        getCourses()
            .then(data => { setCourses(data); setLoadingCourses(false) })
            .catch(() => setLoadingCourses(false))
    }, [])

    async function selectCourse(course) {
        setSelected(course)
        setLoadingArticles(true)
        setArticles([])
        const arts = await fetchDevToArticles(course.tag)
        setArticles(arts)
        setLoadingArticles(false)
    }

    const filtered = articles.filter(a =>
        a.title.toLowerCase().includes(search.toLowerCase())
    )

    const LEVEL_COLORS = {
        Beginner: { bg: 'var(--success-dim)', color: 'var(--success)' },
        Intermediate: { bg: 'var(--warning-dim)', color: 'var(--warning)' },
        Advanced: { bg: 'var(--danger-dim)', color: 'var(--danger)' },
    }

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
                            <Link to="/lessons" className="btn btn-ghost btn-sm">Lessons</Link>
                            <button className="btn btn-outline btn-sm" onClick={apiLogout}><LogOut /> Sign Out</button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad">
                {!selected ? (
                    <>
                        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                            <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '.5rem' }}>📚 All Courses</h1>
                            <p style={{ color: 'var(--muted-fg)', fontSize: '1.0625rem' }}>
                                Choose a course and explore real articles from the developer community
                            </p>
                        </div>

                        {loadingCourses ? (
                            <p style={{ textAlign: 'center', color: 'var(--muted-fg)' }}>Loading courses...</p>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: '1.5rem' }}>
                                {courses.map(course => {
                                    const lc = LEVEL_COLORS[course.level] ?? LEVEL_COLORS['Beginner']
                                    return (
                                        <div key={course.id} className="card card-hover"
                                            onClick={() => selectCourse(course)}
                                            style={{ padding: '2rem', cursor: 'pointer' }}>
                                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{course.icon}</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginBottom: '.75rem' }}>
                                                <h2 style={{ fontWeight: 700, fontSize: '1.1875rem', flex: 1 }}>{course.title}</h2>
                                                <span style={{ padding: '.2rem .6rem', borderRadius: '99px', fontSize: '.75rem', fontWeight: 600, background: lc.bg, color: lc.color, flexShrink: 0 }}>
                                                    {course.level}
                                                </span>
                                            </div>
                                            <p style={{ color: 'var(--muted-fg)', fontSize: '.9rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                                                {course.description}
                                            </p>
                                            <button className="btn btn-primary btn-sm btn-full">
                                                Explore Course →
                                            </button>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        {/* Course articles view */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                            <button onClick={() => { setSelected(null); setArticles([]); setSearch('') }}
                                className="btn btn-outline btn-sm">← Back to Courses</button>
                            <div>
                                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                                    {selected.icon} {selected.title}
                                </h1>
                                <p style={{ color: 'var(--muted-fg)', fontSize: '.875rem' }}>
                                    Real articles from the developer community · Powered by Dev.to
                                </p>
                            </div>
                        </div>

                        {/* Search within course */}
                        <div style={{ marginBottom: '1.5rem', maxWidth: '400px' }}>
                            <input type="text" className="form-input"
                                placeholder="Search articles..."
                                value={search} onChange={e => setSearch(e.target.value)} />
                        </div>

                        {loadingArticles ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted-fg)' }}>
                                <p>Loading articles from Dev.to...</p>
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px,1fr))', gap: '1.5rem' }}>
                                {filtered.map(article => (
                                    <a key={article.id} href={article.url} target="_blank" rel="noreferrer"
                                        style={{ display: 'block', textDecoration: 'none', color: 'var(--fg)' }}>
                                        <div className="card card-hover" style={{ overflow: 'hidden', height: '100%' }}>
                                            {article.cover && (
                                                <img src={article.cover} alt={article.title}
                                                    style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
                                            )}
                                            <div style={{ padding: '1.25rem' }}>
                                                <h3 style={{
                                                    fontWeight: 600, fontSize: '1rem', marginBottom: '.5rem', lineHeight: 1.4,
                                                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                                                }}>
                                                    {article.title}
                                                </h3>
                                                {article.description && (
                                                    <p style={{
                                                        fontSize: '.8125rem', color: 'var(--muted-fg)', marginBottom: '.75rem', lineHeight: 1.5,
                                                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                                                    }}>
                                                        {article.description}
                                                    </p>
                                                )}
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', flexWrap: 'wrap' }}>
                                                    <img src={article.avatar} alt={article.author}
                                                        style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
                                                    <span style={{ fontSize: '.8rem', color: 'var(--muted-fg)' }}>{article.author}</span>
                                                    <span style={{ fontSize: '.8rem', color: 'var(--muted-fg)', marginLeft: 'auto' }}>
                                                        ⏱ {article.readTime} min read
                                                    </span>
                                                </div>
                                                {article.tags.length > 0 && (
                                                    <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap', marginTop: '.75rem' }}>
                                                        {article.tags.slice(0, 3).map(tag => (
                                                            <span key={tag} style={{
                                                                fontSize: '.7rem', padding: '.15rem .5rem',
                                                                background: 'var(--primary-dim)', color: 'var(--primary)',
                                                                borderRadius: '99px', fontWeight: 500
                                                            }}>#{tag}</span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        )}

                        {!loadingArticles && filtered.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted-fg)' }}>
                                <p>No articles found for "{search}"</p>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    )
}
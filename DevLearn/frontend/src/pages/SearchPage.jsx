import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Code2, LogOut, Search } from '../components/Icons.jsx'
import { logout as apiLogout, getAllLessons } from '../services/apiService.js'
import { searchYouTubeVideos, searchGitHubCode } from '../services/externalApiService.js'

export default function SearchPage() {
    const [params, setParams] = useSearchParams()
    const [query, setQuery] = useState(params.get('q') ?? '')
    const [lessons, setLessons] = useState([])
    const [videos, setVideos] = useState([])
    const [repos, setRepos] = useState([])
    const [loading, setLoading] = useState(false)
    const [allLessons, setAllLessons] = useState([])

    useEffect(() => {
        getAllLessons().then(setAllLessons).catch(console.error)
    }, [])

    useEffect(() => {
        const q = params.get('q')
        if (q) { setQuery(q); doSearch(q) }
    }, [params])

    async function doSearch(term) {
        if (!term.trim()) return
        setLoading(true)

        // Search lessons locally
        const matchedLessons = allLessons.filter(l =>
            l.title.toLowerCase().includes(term.toLowerCase()) ||
            l.category.toLowerCase().includes(term.toLowerCase())
        )
        setLessons(matchedLessons)

        // Search external APIs in parallel
        const [vids, ghRepos] = await Promise.all([
            searchYouTubeVideos(term, 4),
            searchGitHubCode(term)
        ])
        setVideos(vids)
        setRepos(ghRepos)
        setLoading(false)
    }

    function handleSearch(e) {
        e.preventDefault()
        setParams({ q: query })
        doSearch(query)
    }

    const totalResults = lessons.length + videos.length + repos.length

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

            <main className="container main-pad">
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '1.5rem' }}>🔍 Search</h1>

                {/* Search bar */}
                <form onSubmit={handleSearch}
                    style={{ display: 'flex', gap: '.75rem', marginBottom: '2rem', maxWidth: '600px' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <span style={{ position: 'absolute', left: '.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-fg)', display: 'flex' }}>
                            <Search />
                        </span>
                        <input type="text" className="form-input"
                            style={{ paddingLeft: '2.5rem' }}
                            placeholder="Search lessons, videos, GitHub repos..."
                            value={query} onChange={e => setQuery(e.target.value)} />
                    </div>
                    <button type="submit" className="btn btn-primary">Search</button>
                </form>

                {loading && (
                    <p style={{ color: 'var(--muted-fg)', marginBottom: '1.5rem' }}>Searching...</p>
                )}

                {!loading && params.get('q') && (
                    <p style={{ color: 'var(--muted-fg)', marginBottom: '1.5rem' }}>
                        Found <strong>{totalResults}</strong> results for "<strong>{params.get('q')}</strong>"
                    </p>
                )}

                {/* Lessons results */}
                {lessons.length > 0 && (
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>
                            📚 Lessons ({lessons.length})
                        </h2>
                        <div className="stack">
                            {lessons.map(l => (
                                <Link key={l.id} to={`/lessons/${l.id}`}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem',
                                        background: 'var(--card)', border: '1px solid var(--border)',
                                        borderRadius: 'var(--radius)', textDecoration: 'none', color: 'var(--fg)',
                                        transition: 'border-color .2s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                                    <div style={{
                                        width: '40px', height: '40px', borderRadius: 'var(--radius-sm)',
                                        background: 'var(--primary-dim)', color: 'var(--primary)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700
                                    }}>
                                        {l.id}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600 }}>{l.title}</div>
                                        <div style={{ fontSize: '.8rem', color: 'var(--muted-fg)' }}>{l.category} · {l.duration}</div>
                                    </div>
                                    <span style={{ color: 'var(--primary)', fontSize: '.875rem' }}>View →</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Videos results */}
                {videos.length > 0 && (
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>
                            📺 YouTube Videos ({videos.length})
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px,1fr))', gap: '1rem' }}>
                            {videos.map(v => (
                                <a key={v.id} href={v.url} target="_blank" rel="noreferrer"
                                    style={{ display: 'block', textDecoration: 'none', color: 'var(--fg)' }}>
                                    <div className="card card-hover" style={{ overflow: 'hidden' }}>
                                        <img src={v.thumbnail} alt={v.title}
                                            style={{ width: '100%', height: '150px', objectFit: 'cover', display: 'block' }} />
                                        <div style={{ padding: '.75rem' }}>
                                            <p style={{
                                                fontWeight: 600, fontSize: '.875rem', lineHeight: 1.4, marginBottom: '.25rem',
                                                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                                            }}>
                                                {v.title}
                                            </p>
                                            <p style={{ fontSize: '.75rem', color: 'var(--muted-fg)' }}>{v.channel}</p>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                {/* GitHub results */}
                {repos.length > 0 && (
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>
                            💻 GitHub Repositories ({repos.length})
                        </h2>
                        <div className="stack">
                            {repos.map((repo, i) => (
                                <a key={i} href={repo.url} target="_blank" rel="noreferrer"
                                    style={{
                                        display: 'block', padding: '1rem', background: 'var(--card)',
                                        border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                                        textDecoration: 'none', color: 'var(--fg)', transition: 'border-color .2s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginBottom: '.35rem' }}>
                                        <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{repo.name}</span>
                                        <span style={{ marginLeft: 'auto', fontSize: '.8rem', color: 'var(--muted-fg)' }}>
                                            ⭐ {repo.stars?.toLocaleString()}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '.875rem', color: 'var(--muted-fg)', marginBottom: '.5rem' }}>
                                        {repo.description}
                                    </p>
                                    {repo.language && (
                                        <span style={{
                                            fontSize: '.75rem', padding: '.15rem .6rem',
                                            background: 'var(--primary-dim)', color: 'var(--primary)',
                                            borderRadius: '99px', fontWeight: 600
                                        }}>{repo.language}</span>
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                {!loading && params.get('q') && totalResults === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted-fg)' }}>
                        <p style={{ fontSize: '1.1rem' }}>No results found for "{params.get('q')}"</p>
                        <p style={{ marginTop: '.5rem' }}>Try different keywords</p>
                    </div>
                )}
            </main>
        </div>
    )
}
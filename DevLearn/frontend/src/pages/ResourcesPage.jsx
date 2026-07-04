import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Code2, Search, LogOut } from '../components/Icons.jsx'
import { logout as apiLogout } from '../services/apiService.js'
import { searchYouTubeVideos, searchGitHubCode, searchWikipedia } from '../services/externalApiService.js'

const PlayIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
const StarIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>

const SUGGESTED = [
    'React Components', 'JavaScript Arrays', 'CSS Flexbox',
    'Async Await', 'REST API', 'SQL Joins', 'Git Commands',
    'Node.js', 'TypeScript', 'Web Security'
]

export default function ResourcesPage() {
    const [query, setQuery] = useState('')
    const [videos, setVideos] = useState([])
    const [repos, setRepos] = useState([])
    const [wiki, setWiki] = useState(null)
    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)

    async function handleSearch(searchTerm) {
        const term = searchTerm || query
        if (!term.trim()) return
        setQuery(term)
        setLoading(true)
        setSearched(true)
        try {
            const [vids, ghRepos, wikiData] = await Promise.all([
                searchYouTubeVideos(term, 6),
                searchGitHubCode(term),
                searchWikipedia(term)
            ])
            setVideos(vids)
            setRepos(ghRepos)
            setWiki(wikiData)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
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
                            <button className="btn btn-outline btn-sm" onClick={apiLogout}>
                                <LogOut /> Sign Out
                            </button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container main-pad">
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '.5rem' }}>
                        📚 Learning Resources
                    </h1>
                    <p style={{ color: 'var(--muted-fg)', fontSize: '1.0625rem' }}>
                        Search for videos, GitHub projects, and Wikipedia articles on any topic
                    </p>
                </div>

                {/* Search bar */}
                <div style={{ maxWidth: '600px', margin: '0 auto 2rem', display: 'flex', gap: '.75rem' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <span style={{ position: 'absolute', left: '.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-fg)', display: 'flex' }}>
                            <Search />
                        </span>
                        <input
                            type="text"
                            className="form-input"
                            style={{ paddingLeft: '2.5rem' }}
                            placeholder="Search any topic... e.g. React Hooks"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleSearch()}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={() => handleSearch()}>
                        Search
                    </button>
                </div>

                {/* Suggested topics */}
                {!searched && (
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <p style={{ color: 'var(--muted-fg)', marginBottom: '1rem', fontSize: '.875rem' }}>
                            Try searching for:
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', justifyContent: 'center' }}>
                            {SUGGESTED.map(topic => (
                                <button key={topic}
                                    className="btn btn-outline btn-sm"
                                    onClick={() => handleSearch(topic)}>
                                    {topic}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {loading && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted-fg)' }}>
                        <p style={{ fontSize: '1.1rem' }}>Searching across YouTube, GitHub and Wikipedia...</p>
                    </div>
                )}

                {!loading && searched && (
                    <>
                        {/* Videos */}
                        {videos.length > 0 && (
                            <div style={{ marginBottom: '2.5rem' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                                    📺 YouTube Videos for "{query}"
                                </h2>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px,1fr))', gap: '1rem' }}>
                                    {videos.map(v => (
                                        <div key={v.id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
                                            <div style={{ position: 'relative', cursor: 'pointer' }}
                                                onClick={() => window.open(v.url, '_blank')}>
                                                <img src={v.thumbnail} alt={v.title}
                                                    style={{ width: '100%', height: '170px', objectFit: 'cover', display: 'block' }} />
                                                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'red', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                                        <PlayIcon />
                                                    </div>
                                                </div>
                                            </div>
                                            <div style={{ padding: '.75rem' }}>
                                                <p style={{
                                                    fontWeight: 600, fontSize: '.875rem', marginBottom: '.25rem', lineHeight: 1.4,
                                                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                                                }}>
                                                    {v.title}
                                                </p>
                                                <p style={{ fontSize: '.75rem', color: 'var(--muted-fg)' }}>{v.channel}</p>
                                                <a href={v.url} target="_blank" rel="noreferrer"
                                                    style={{ fontSize: '.75rem', color: 'var(--primary)', marginTop: '.5rem', display: 'inline-block' }}>
                                                    Watch on YouTube ↗
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Wikipedia */}
                        {wiki && (
                            <div style={{ marginBottom: '2.5rem' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                                    🌐 Wikipedia
                                </h2>
                                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
                                    <h3 style={{ fontWeight: 700, marginBottom: '.75rem' }}>{wiki.title}</h3>
                                    {wiki.thumbnail && (
                                        <img src={wiki.thumbnail} alt={wiki.title}
                                            style={{ float: 'right', marginLeft: '1rem', marginBottom: '1rem', borderRadius: 'var(--radius-sm)', maxWidth: '160px' }} />
                                    )}
                                    <p style={{ lineHeight: 1.8, marginBottom: '1rem', color: 'var(--fg)' }}>{wiki.summary}</p>
                                    <a href={wiki.url} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                                        Read full article ↗
                                    </a>
                                </div>
                            </div>
                        )}

                        {/* GitHub */}
                        {repos.length > 0 && (
                            <div style={{ marginBottom: '2.5rem' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                                    💻 GitHub Repositories
                                </h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                                    {repos.map((repo, i) => (
                                        <a key={i} href={repo.url} target="_blank" rel="noreferrer"
                                            style={{ display: 'block', padding: '1rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', textDecoration: 'none', color: 'var(--fg)', transition: 'border-color .2s' }}
                                            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                                            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginBottom: '.4rem' }}>
                                                <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{repo.name}</span>
                                                <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '.25rem', fontSize: '.8rem', color: 'var(--muted-fg)' }}>
                                                    <StarIcon /> {repo.stars.toLocaleString()}
                                                </span>
                                            </div>
                                            <p style={{ fontSize: '.875rem', color: 'var(--muted-fg)', marginBottom: '.5rem' }}>
                                                {repo.description}
                                            </p>
                                            {repo.language && (
                                                <span style={{ fontSize: '.75rem', padding: '.15rem .6rem', background: 'var(--primary-dim)', color: 'var(--primary)', borderRadius: '99px', fontWeight: 600 }}>
                                                    {repo.language}
                                                </span>
                                            )}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        {videos.length === 0 && repos.length === 0 && !wiki && (
                            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted-fg)' }}>
                                <p>No results found for "{query}". Try a different search term.</p>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    )
}
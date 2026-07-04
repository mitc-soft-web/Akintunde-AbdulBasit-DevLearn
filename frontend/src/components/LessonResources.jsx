import { useState, useEffect } from 'react'
import {
    searchYouTubeVideos,
    searchWikipedia,
    getMDNLinks,
    searchGitHubCode
} from '../services/externalApiService.js'

// ── Icons ─────────────────────────────────────────────────────
const PlayIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
const BookIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
const StarIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
const GithubIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
const WikiIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>

// ── Video Card ────────────────────────────────────────────────
function VideoCard({ video }) {
    const [playing, setPlaying] = useState(false)

    return (
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            {playing ? (
                <iframe
                    width="100%"
                    height="200"
                    src={`${video.embedUrl}?autoplay=1`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            ) : (
                <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setPlaying(true)}>
                    <img src={video.thumbnail} alt={video.title}
                        style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
                    <div style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(0,0,0,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div style={{
                            width: '52px', height: '52px', borderRadius: '50%',
                            background: 'red', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'white'
                        }}>
                            <PlayIcon />
                        </div>
                    </div>
                </div>
            )}
            <div style={{ padding: '0.75rem' }}>
                <p style={{
                    fontWeight: 600, fontSize: '.875rem', marginBottom: '.25rem', lineHeight: 1.4,
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                }}>
                    {video.title}
                </p>
                <p style={{ fontSize: '.75rem', color: 'var(--muted-fg)' }}>{video.channel}</p>
                <a href={video.url} target="_blank" rel="noreferrer"
                    style={{ fontSize: '.75rem', color: 'var(--primary)', marginTop: '.5rem', display: 'inline-block' }}>
                    Open on YouTube ↗
                </a>
            </div>
        </div>
    )
}

// ── Main Resources Component ──────────────────────────────────
export default function LessonResources({ lessonTitle }) {
    const [videos, setVideos] = useState([])
    const [wiki, setWiki] = useState(null)
    const [repos, setRepos] = useState([])
    const [mdnLinks, setMdnLinks] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('videos')

    useEffect(() => {
        async function loadResources() {
            setLoading(true)
            try {
                const [vids, wikiData, ghRepos] = await Promise.all([
                    searchYouTubeVideos(lessonTitle),
                    searchWikipedia(lessonTitle.split(' ').slice(0, 3).join(' ')),
                    searchGitHubCode(lessonTitle)
                ])
                setVideos(vids)
                setWiki(wikiData)
                setRepos(ghRepos)
                setMdnLinks(getMDNLinks(lessonTitle))
            } catch (err) {
                console.error('Failed to load resources:', err)
            } finally {
                setLoading(false)
            }
        }
        loadResources()
    }, [lessonTitle])

    const tabs = [
        { id: 'videos', label: '📺 Videos', count: videos.length },
        { id: 'docs', label: '📖 Documentation', count: mdnLinks.length },
        { id: 'github', label: '💻 GitHub Repos', count: repos.length },
        { id: 'wiki', label: '🌐 Wikipedia', count: wiki ? 1 : 0 },
    ]

    return (
        <div style={{ marginTop: '2.5rem', borderTop: '2px solid var(--border)', paddingTop: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                📚 Learning Resources
            </h2>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                {tabs.map(tab => (
                    <button key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`btn btn-sm ${activeTab === tab.id ? 'btn-primary' : 'btn-outline'}`}>
                        {tab.label}
                        {tab.count > 0 && (
                            <span style={{
                                marginLeft: '.35rem', padding: '.1rem .4rem',
                                background: activeTab === tab.id ? 'rgba(255,255,255,0.3)' : 'var(--muted)',
                                borderRadius: '99px', fontSize: '.7rem', fontWeight: 700
                            }}>{tab.count}</span>
                        )}
                    </button>
                ))}
            </div>

            {loading && (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--muted-fg)' }}>
                    Loading resources...
                </div>
            )}

            {!loading && (
                <>
                    {/* Videos Tab */}
                    {activeTab === 'videos' && (
                        <div>
                            {videos.length === 0 ? (
                                <p style={{ color: 'var(--muted-fg)' }}>No videos found. Check your YouTube API key.</p>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px,1fr))', gap: '1rem' }}>
                                    {videos.map(v => <VideoCard key={v.id} video={v} />)}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Documentation Tab */}
                    {activeTab === 'docs' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                            {mdnLinks.map((link, i) => (
                                <a key={i} href={link.url} target="_blank" rel="noreferrer"
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '.75rem',
                                        padding: '1rem', background: 'var(--card)',
                                        border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                                        textDecoration: 'none', color: 'var(--fg)',
                                        transition: 'border-color .2s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                                >
                                    <span style={{ color: 'var(--primary)' }}><BookIcon /></span>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: '.9375rem' }}>{link.title}</div>
                                        <div style={{ fontSize: '.8rem', color: 'var(--muted-fg)', marginTop: '.2rem' }}>
                                            {link.url.replace('https://', '')}
                                        </div>
                                    </div>
                                    <span style={{ marginLeft: 'auto', color: 'var(--primary)', fontSize: '1.1rem' }}>↗</span>
                                </a>
                            ))}
                        </div>
                    )}

                    {/* GitHub Tab */}
                    {activeTab === 'github' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                            {repos.length === 0 ? (
                                <p style={{ color: 'var(--muted-fg)' }}>No repos found.</p>
                            ) : repos.map((repo, i) => (
                                <a key={i} href={repo.url} target="_blank" rel="noreferrer"
                                    style={{
                                        display: 'block', padding: '1rem',
                                        background: 'var(--card)', border: '1px solid var(--border)',
                                        borderRadius: 'var(--radius)', textDecoration: 'none', color: 'var(--fg)',
                                        transition: 'border-color .2s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginBottom: '.4rem' }}>
                                        <span style={{ color: 'var(--muted-fg)' }}><GithubIcon /></span>
                                        <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{repo.name}</span>
                                        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '.25rem', fontSize: '.8rem', color: 'var(--muted-fg)' }}>
                                            <StarIcon /> {repo.stars.toLocaleString()}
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
                    )}

                    {/* Wikipedia Tab */}
                    {activeTab === 'wiki' && (
                        <div>
                            {!wiki ? (
                                <p style={{ color: 'var(--muted-fg)' }}>No Wikipedia article found for this topic.</p>
                            ) : (
                                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginBottom: '1rem' }}>
                                        <span style={{ color: 'var(--primary)' }}><WikiIcon /></span>
                                        <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{wiki.title}</h3>
                                    </div>
                                    {wiki.thumbnail && (
                                        <img src={wiki.thumbnail} alt={wiki.title}
                                            style={{ float: 'right', marginLeft: '1rem', marginBottom: '1rem', borderRadius: 'var(--radius-sm)', maxWidth: '180px' }} />
                                    )}
                                    <p style={{ lineHeight: 1.8, color: 'var(--fg)', marginBottom: '1rem' }}>{wiki.summary}</p>
                                    <a href={wiki.url} target="_blank" rel="noreferrer"
                                        className="btn btn-outline btn-sm">
                                        Read full article on Wikipedia ↗
                                    </a>
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    )
}
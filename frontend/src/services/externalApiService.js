
// External API Service
// Connects to YouTube, GitHub, and Wikipedia/MDN APIs

// ── API KEYS HERE
const YOUTUBE_API_KEY = 'YOUR_YOUTUBE_API_KEY'
const GITHUB_TOKEN = 'YOUR_GITHUB_TOKEN'


// ── YouTube API ──────────────────────────────────────────────
export async function searchYouTubeVideos(query, maxResults = 4) {
    try {
        const searchQuery = encodeURIComponent(`${query} tutorial React`)
        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchQuery}&maxResults=${maxResults}&type=video&relevanceLanguage=en&key=${YOUTUBE_API_KEY}`

        const res = await fetch(url)
        const data = await res.json()

        if (data.error) {
            console.error('YouTube API error:', data.error.message)
            return []
        }

        return data.items.map(item => ({
            id: item.id.videoId,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
            thumbnail: item.snippet.thumbnails.medium.url,
            description: item.snippet.description,
            url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
            embedUrl: `https://www.youtube.com/embed/${item.id.videoId}`
        }))
    } catch (err) {
        console.error('Failed to fetch YouTube videos:', err)
        return []
    }
}

// ── Wikipedia API ─────────────────────────────────────────────
export async function searchWikipedia(query) {
    try {
        const searchQuery = encodeURIComponent(query)
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${searchQuery}`

        const res = await fetch(url)
        const data = await res.json()

        if (data.type === 'disambiguation' || !data.extract) return null

        return {
            title: data.title,
            summary: data.extract,
            url: data.content_urls?.desktop?.page,
            thumbnail: data.thumbnail?.source
        }
    } catch (err) {
        console.error('Failed to fetch Wikipedia:', err)
        return null
    }
}

// ── MDN Search ────────────────────────────────────────────────
export function getMDNLinks(lessonTitle) {
    const mdnMap = {
        'Introduction to Components': [
            { title: 'MDN: JavaScript Functions', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions' },
            { title: 'React Docs: Your First Component', url: 'https://react.dev/learn/your-first-component' },
        ],
        'Understanding State': [
            { title: 'React Docs: useState', url: 'https://react.dev/reference/react/useState' },
            { title: 'React Docs: State: A Component\'s Memory', url: 'https://react.dev/learn/state-a-components-memory' },
        ],
        'Working with Props': [
            { title: 'React Docs: Passing Props', url: 'https://react.dev/learn/passing-props-to-a-component' },
            { title: 'MDN: JavaScript Objects', url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Basics' },
        ],
        'Event Handling': [
            { title: 'React Docs: Responding to Events', url: 'https://react.dev/learn/responding-to-events' },
            { title: 'MDN: Introduction to Events', url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events' },
        ],
        'React Hooks Deep Dive': [
            { title: 'React Docs: Hooks Reference', url: 'https://react.dev/reference/react' },
            { title: 'React Docs: useEffect', url: 'https://react.dev/reference/react/useEffect' },
        ],
        'Styling Components': [
            { title: 'MDN: CSS Basics', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps' },
            { title: 'MDN: CSS Selectors', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors' },
        ],
        'React Router & Navigation': [
            { title: 'React Router Docs', url: 'https://reactrouter.com/en/main' },
            { title: 'MDN: History API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/History_API' },
        ],
        'Forms & Validation': [
            { title: 'React Docs: Forms', url: 'https://react.dev/learn/sharing-state-between-components' },
            { title: 'MDN: HTML Forms', url: 'https://developer.mozilla.org/en-US/docs/Learn/Forms' },
        ],
    }
    return mdnMap[lessonTitle] ?? []
}

// ── GitHub API ────────────────────────────────────────────────
export async function searchGitHubCode(query, language = 'javascript') {
    try {
        const searchQuery = encodeURIComponent(`${query} language:${language}`)
        const headers = {
            'Accept': 'application/vnd.github.v3+json',
        }
        if (GITHUB_TOKEN && GITHUB_TOKEN !== 'PASTE_YOUR_GITHUB_TOKEN_HERE') {
            headers['Authorization'] = `token ${GITHUB_TOKEN}`
        }

        const res = await fetch(
            `https://api.github.com/search/repositories?q=${searchQuery}&sort=stars&per_page=4`,
            { headers }
        )
        const data = await res.json()

        if (!data.items) return []

        return data.items.map(repo => ({
            name: repo.full_name,
            description: repo.description ?? 'No description',
            stars: repo.stargazers_count,
            url: repo.html_url,
            language: repo.language,
            topics: repo.topics ?? []
        }))
    } catch (err) {
        console.error('Failed to fetch GitHub repos:', err)
        return []
    }
}
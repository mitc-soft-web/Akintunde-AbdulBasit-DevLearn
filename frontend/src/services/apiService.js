const API_BASE = 'http://localhost:5050/api'

async function call(endpoint, method = 'GET', body = null) {
    const token = localStorage.getItem('jwt_token')
    const headers = { 'Content-Type': 'application/json' }
    if (token) headers['Authorization'] = `Bearer ${token}`
    const options = { method, headers }
    if (body) options.body = JSON.stringify(body)
    const response = await fetch(`${API_BASE}${endpoint}`, options)
    if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err.message || `Request failed with status ${response.status}`)
    }
    if (response.status === 204) return null
    return response.json()
}

// ── Auth ──────────────────────────────────────────────────────
export async function register(fullName, email, password) {
    const data = await call('/auth/register', 'POST', { fullName, email, password })
    localStorage.setItem('jwt_token', data.token)
    localStorage.setItem('devlearn_user', JSON.stringify(data.user))
    return data
}

export async function login(email, password) {
    const data = await call('/auth/login', 'POST', { email, password })
    localStorage.setItem('jwt_token', data.token)
    localStorage.setItem('devlearn_user', JSON.stringify(data.user))
    return data
}

export function logout() {
    localStorage.removeItem('jwt_token')
    localStorage.removeItem('devlearn_user')
    window.location.href = '/login'
}

export function getCurrentUser() {
    const u = localStorage.getItem('devlearn_user')
    return u ? JSON.parse(u) : null
}

export function isLoggedIn() {
    return !!localStorage.getItem('jwt_token')
}

// ── Lessons ───────────────────────────────────────────────────
export function getAllLessons() { return call('/lessons') }
export function getLesson(id) { return call(`/lessons/${id}`) }

// ── Quizzes ───────────────────────────────────────────────────
export async function getQuizzesByLesson(lessonId) {
    const jwtToken = localStorage.getItem('jwt_token')
    const headers = { 'Content-Type': 'application/json' }
    if (jwtToken) headers['Authorization'] = `Bearer ${jwtToken}`

    // Backend always generates questions dynamically from the lesson's own content.
    // No query flags needed — strategy selection (AI → external API → DB) happens server-side.
    const res = await fetch(`${API_BASE}/quizzes/lesson/${lessonId}`, { method: 'GET', headers })
    if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || `Request failed with status ${res.status}`)
    }

    const quizToken = res.headers.get('x-quiz-token')
    const data = await res.json().catch(() => [])
    return { questions: data, token: quizToken }
}

export function submitQuizAnswer(quizId, selectedAnswer) { return call('/quizzes/submit', 'POST', { quizId, selectedAnswer }) }
export function submitDynamicAnswer(token, questionIndex, selectedAnswer, lessonId) { return call('/quizzes/submit/dynamic', 'POST', { token, questionIndex, selectedAnswer, lessonId }) }
export function getMyQuizResults() { return call('/quizzes/results') }

// ── Progress ──────────────────────────────────────────────────
export function getMyProgress() { return call('/progress') }
export function startLesson(lessonId) { return call(`/progress/start/${lessonId}`, 'POST') }
export function completeLesson(lessonId, durationMinutes = 0) {
    return call(`/progress/complete/${lessonId}?durationMinutes=${durationMinutes}`, 'PUT')
}

// ── Profile ───────────────────────────────────────────────────
export function getProfile() { return call('/profile') }
export function updateProfile(data) { return call('/profile', 'PUT', data) }
export function changePassword(data) { return call('/profile/password', 'PUT', data) }
export async function uploadPhoto(file) {
    const token = localStorage.getItem('jwt_token')
    const form = new FormData()
    form.append('file', file)
    const res = await fetch(`${API_BASE}/profile/photo`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: form
    })
    if (!res.ok) { const e = await res.json(); throw new Error(e.message) }
    return res.json()
}

// ── Admin ─────────────────────────────────────────────────────
export function getAdminStats() { return call('/admin/stats') }
export function getAdminUsers() { return call('/admin/users') }
export function deleteUser(id) { return call(`/admin/users/${id}`, 'DELETE') }
export function toggleAdmin(id) { return call(`/admin/users/${id}/toggle-admin`, 'PUT') }
export function getLeaderboard() { return call('/admin/leaderboard') }

// ── Comments ──────────────────────────────────────────────────
export function getComments(lessonId) { return call(`/comments/lesson/${lessonId}`) }
export function addComment(lessonId, content) { return call('/comments', 'POST', { lessonId, content }) }
export function deleteComment(id) { return call(`/comments/${id}`, 'DELETE') }

// ── Notes ─────────────────────────────────────────────────────
export function getNote(lessonId) { return call(`/notes/lesson/${lessonId}`) }
export function saveNote(lessonId, content) { return call('/notes', 'POST', { lessonId, content }) }
export function deleteNote(lessonId) { return call(`/notes/lesson/${lessonId}`, 'DELETE') }

// ── Bookmarks ─────────────────────────────────────────────────
export function getBookmarks() { return call('/bookmarks') }
export function addBookmark(lessonId) { return call(`/bookmarks/${lessonId}`, 'POST') }
export function removeBookmark(lessonId) { return call(`/bookmarks/${lessonId}`, 'DELETE') }

// ── Courses ───────────────────────────────────────────────────
export function getCourses() { return call('/courses') }
export function getCourse(id) { return call(`/courses/${id}`) }

// ── Certificates ──────────────────────────────────────────────
export function getMyCertificates() { return call('/certificates') }
export function issueCertificate(courseName) { return call('/certificates/issue', 'POST', { courseName }) }

// ── Search ────────────────────────────────────────────────────
export function searchLessons(query) { return call(`/lessons?search=${encodeURIComponent(query)}`) }


// ── Ratings ───────────────────────────────────────────────────
export function getLessonRating(lessonId) { return call(`/ratings/lesson/${lessonId}`) }
export function rateLesson(lessonId, stars) { return call('/ratings', 'POST', { lessonId, stars }) }
export function ratelesson(lessonId, stars) { return call('/ratings', 'POST', { lessonId, stars }) }
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code2, GradCap, Sparkles, BookOpen, ArrowLeft, ArrowRight,
  CheckCircle2, Boxes, ArrowsRL, MousePointer, Wrench,
  Palette, RouteIcon, FormInput, Zap, Lock, Circle
} from '../components/Icons.jsx'
import useDarkMode from '../hooks/useDarkMode.js'

/* ── Concept metadata ──────────────────────────────────────── */
const CONCEPTS = [
  { id: 'components', Icon: Boxes,        title: 'Components',       level: 'Beginner',     desc: 'Learn how to build reusable UI building blocks that make up your entire application.' },
  { id: 'state',      Icon: Zap,          title: 'State Management', level: 'Beginner',     desc: 'Understand how to manage data that changes over time and makes your app interactive.' },
  { id: 'props',      Icon: ArrowsRL,     title: 'Props',            level: 'Beginner',     desc: 'Master passing data between components to create dynamic, flexible interfaces.' },
  { id: 'events',     Icon: MousePointer, title: 'Event Handling',   level: 'Beginner',     desc: 'Make your app respond to user interactions like clicks, typing, and form submissions.' },
  { id: 'hooks',      Icon: Wrench,       title: 'React Hooks',      level: 'Intermediate', desc: 'Dive deep into useState, useEffect, and other powerful hooks for advanced features.' },
  { id: 'styling',    Icon: Palette,      title: 'Styling',          level: 'Beginner',     desc: 'Explore different ways to style your components including CSS and inline styles.' },
  { id: 'routing',    Icon: RouteIcon,    title: 'Routing',          level: 'Intermediate', desc: 'Create multi-page experiences with React Router for seamless navigation.' },
  { id: 'forms',      Icon: FormInput,    title: 'Forms',            level: 'Intermediate', desc: 'Build forms with validation, handle user input, and manage form state effectively.' },
]

/* ── Lesson content data ───────────────────────────────────── */
const LESSONS = {
  components: {
    title: 'Understanding Components',
    sections: [
      { type: 'text', content: 'Components are the building blocks of React applications. Think of them as reusable pieces of UI that you can combine to build complex interfaces. Every button, form, card, or page in a React app is a component.' },
      { type: 'tip',  content: '💡 Components always start with a capital letter. This helps React distinguish between HTML elements (div, span) and custom components.' },
      { type: 'code', title: 'A Simple Component', code: `function Greeting({ name }) {\n  return (\n    <div>\n      <h2>Hello, {name}!</h2>\n      <p>Welcome to React.</p>\n    </div>\n  );\n}\n\n// Usage\n<Greeting name="Student" />` },
      { type: 'text', content: 'Components receive data through "props". In the example above, "name" is a prop that makes the component reusable for any name.' },
    ],
  },
  state: {
    title: 'Managing State',
    sections: [
      { type: 'text', content: 'State is data that changes over time in your application. When state changes, React automatically re-renders the component to reflect the new data. This is what makes React apps interactive!' },
      { type: 'code', title: 'useState Hook', code: `import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>\n        Click me\n      </button>\n    </div>\n  );\n}` },
      { type: 'tip',  content: '💡 Never modify state directly! Always use the setter function (like setCount). React needs to know when state changes to update the UI.' },
    ],
  },
  props: {
    title: 'Props: Passing Data',
    sections: [
      { type: 'text', content: 'Props (short for properties) are how components communicate. Parent components pass data down to child components through props, similar to passing arguments to a function.' },
      { type: 'code', title: 'Passing Props', code: `function WelcomeMessage({ name, notifications }) {\n  return (\n    <div>\n      <h1>Welcome back, {name}!</h1>\n      {notifications > 0 && (\n        <p>You have {notifications} new notifications</p>\n      )}\n    </div>\n  );\n}\n\n// Usage\n<WelcomeMessage name="Alex" notifications={5} />` },
      { type: 'tip',  content: '💡 Props are read-only! A child component should never modify the props it receives. If you need to change data, use state instead.' },
    ],
  },
  events: {
    title: 'Handling Events',
    sections: [
      { type: 'text', content: 'Events let your app respond to user actions like clicks, typing, form submissions, and more. In React, you handle events using camelCase event handlers like onClick, onChange, onSubmit.' },
      { type: 'code', title: 'Event Handlers', code: `function EventExample() {\n  const handleClick = () => alert('Clicked!');\n  const handleChange = (e) => console.log(e.target.value);\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    console.log('Form submitted!');\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input onChange={handleChange} placeholder="Type…" />\n      <button type="button" onClick={handleClick}>Click Me</button>\n      <button type="submit">Submit</button>\n    </form>\n  );\n}` },
      { type: 'tip',  content: '💡 Pass function references to event handlers, not calls. Write onClick={handleClick}, not onClick={handleClick()}.' },
    ],
  },
  hooks: {
    title: 'React Hooks Deep Dive',
    sections: [
      { type: 'text', content: 'Hooks are special functions that let you "hook into" React features inside function components — state, lifecycle, refs, and more — without writing class components.' },
      { type: 'code', title: 'Common Hooks', code: `import { useState, useEffect, useRef } from 'react';\n\nfunction HooksExample() {\n  const [data, setData] = useState([]);\n  const inputRef = useRef(null);\n\n  useEffect(() => {\n    console.log('Component mounted!');\n    return () => console.log('Unmounting…');\n  }, []);   // empty array = run once on mount\n\n  return <input ref={inputRef} placeholder="Focus me" />;\n}` },
      { type: 'tip',  content: '💡 Hooks must be called at the top level of your component — not inside loops, conditions, or nested functions.' },
    ],
  },
  styling: {
    title: 'Styling Your App',
    sections: [
      { type: 'text', content: 'There are multiple ways to style React components. Plain CSS is always available, reliable, and requires no extra tools — perfect for academic projects!' },
      { type: 'code', title: 'Styling Methods', code: `/* styles.css */\n.card { background: white; border-radius: 8px; padding: 20px; }\n.active { background: #0077cc; color: white; }\n\n// Component\nimport './styles.css';\n\nfunction Card({ isActive }) {\n  return (\n    <div className={\`card \${isActive ? 'active' : ''}\`}>\n      Content here\n    </div>\n  );\n}` },
      { type: 'tip',  content: '💡 Prefer plain CSS for academic projects — it meets all requirements and avoids dependency issues during grading.' },
    ],
  },
  routing: {
    title: 'Navigation & Routing',
    sections: [
      { type: 'text', content: 'React Router lets you create multi-page experiences in single-page apps. Users navigate between views without full page reloads — fast and seamless.' },
      { type: 'code', title: 'Setting Up Routes', code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <Link to="/">Home</Link>\n        <Link to="/about">About</Link>\n      </nav>\n      <Routes>\n        <Route path="/"      element={<HomePage />} />\n        <Route path="/about" element={<AboutPage />} />\n        <Route path="*"      element={<NotFoundPage />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}` },
      { type: 'tip',  content: '💡 Use <Link> instead of <a> tags for internal navigation. This enables client-side routing without page reloads.' },
    ],
  },
  forms: {
    title: 'Forms & User Input',
    sections: [
      { type: 'text', content: 'Forms collect user input. In React, "controlled components" bind form data to state — every keystroke updates state, and state drives the input value.' },
      { type: 'code', title: 'Controlled Form', code: `function ContactForm() {\n  const [form, setForm] = useState({ name: '', email: '' });\n\n  const handleChange = (e) => {\n    const { name, value } = e.target;\n    setForm(prev => ({ ...prev, [name]: value }));\n  };\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    fetch('/api/contact', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify(form),\n    });\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name="name"  value={form.name}  onChange={handleChange} />\n      <input name="email" value={form.email} onChange={handleChange} />\n      <button type="submit">Send</button>\n    </form>\n  );\n}` },
      { type: 'tip',  content: '💡 Always call e.preventDefault() in submit handlers to stop the browser from reloading the page.' },
    ],
  },
}

/* ── LessonViewer component (inline, no external deps) ─────── */
function LessonViewer({ lessonId, onBack, onNext, onPrevious, hasNext, hasPrevious }) {
  const lesson = LESSONS[lessonId]
  if (!lesson) return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--muted-fg)' }}>
      <p>Lesson not found.</p>
      <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={onBack}>Go Back</button>
    </div>
  )
  return (
    <div className="lesson-viewer fade-in">
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: '1.5rem' }} onClick={onBack}>
        <ArrowLeft /> Back to Concepts
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '.9rem', marginBottom: '2rem' }}>
        <div className="brand-icon"><BookOpen /></div>
        <h1 style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 700 }}>{lesson.title}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {lesson.sections.map((s, i) => (
          <div key={i} className="slide-up" style={{ animationDelay: `${i * 80}ms` }}>
            {s.type === 'text' && <p className="lesson-section-text">{s.content}</p>}
            {s.type === 'tip'  && <div className="lesson-tip">{s.content}</div>}
            {s.type === 'code' && (
              <div>
                {s.title && <div className="code-title">{s.title}</div>}
                <div className="code-block"><pre><code>{s.code}</code></pre></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
        <button className="btn btn-outline btn-sm" onClick={onPrevious} disabled={!hasPrevious}>
          <ArrowLeft /> Previous
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', color: 'var(--success)', fontWeight: 500, fontSize: '.9rem' }}>
          <CheckCircle2 /> Keep going!
        </div>
        <button className="btn btn-primary btn-sm" onClick={onNext} disabled={!hasNext}>
          Next Lesson <ArrowRight />
        </button>
      </div>
    </div>
  )
}

/* ── ProgressTracker widget ───────────────────────────────── */
function ProgressTracker({ completed, current }) {
  const pct = Math.round((completed.length / CONCEPTS.length) * 100)
  return (
    <div className="card pt-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ fontWeight: 600 }}>Your Progress</span>
        <span style={{ fontSize: '.8125rem', color: 'var(--muted-fg)' }}>{completed.length} of {CONCEPTS.length} completed</span>
      </div>
      <div className="progress-track h-sm" style={{ marginBottom: '1.25rem' }}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.25rem' }}>
        {CONCEPTS.map((c, i) => {
          const done    = completed.includes(c.id)
          const active  = current === c.id
          const locked  = !done && !active && i > completed.length
          return (
            <div key={c.id} className={`pt-item ${active ? 'current' : ''}`}>
              <span className="pt-icon" style={{ color: done ? 'var(--success)' : active ? 'var(--primary)' : 'var(--muted-fg)' }}>
                {done ? <CheckCircle2 /> : locked ? <Lock /> : <Circle />}
              </span>
              <span style={{
                fontSize: '.875rem',
                color: done ? 'var(--fg)' : active ? 'var(--primary)' : 'var(--muted-fg)',
                fontWeight: active ? 600 : 400,
                textDecoration: done ? 'line-through' : 'none',
              }}>{c.title}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
//// Redirect logged-in users away from landing page
//const storedUser = (() => {
//    try { return JSON.parse(localStorage.getItem('devlearn_user')); }
//    catch { return null; }
//})();

//if (storedUser) {
//    window.location.href = storedUser.isAdmin ? '/admin' : '/dashboard';
//    return null;
//}

/* ── Main Index page ──────────────────────────────────────── */
export default function Index() {
    const [dark, toggleDark] = useDarkMode()
    const [view, setView] = useState('home')
    const [currentId, setCurrentId] = useState(null)
    const [completed, setCompleted] = useState([])

    // Redirect logged-in users to their dashboard
    const storedUser = (() => {
        try { return JSON.parse(localStorage.getItem('devlearn_user')); }
        catch { return null; }
    })();

    if (storedUser) {
        window.location.href = storedUser.isAdmin ? '/admin' : '/dashboard';
        return null;
    }
  function startLesson(id) { setCurrentId(id); setView('lesson'); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  function goBack() {
    if (currentId && !completed.includes(currentId)) setCompleted(p => [...p, currentId])
    setView('home'); setCurrentId(null)
  }

  const idx     = CONCEPTS.findIndex(c => c.id === currentId)
  const hasNext = idx < CONCEPTS.length - 1
  const hasPrev = idx > 0

  function goNext() {
    if (!hasNext) return
    if (currentId && !completed.includes(currentId)) setCompleted(p => [...p, currentId])
    startLesson(CONCEPTS[idx + 1].id)
  }
  function goPrev() { if (hasPrev) startLesson(CONCEPTS[idx - 1].id) }

  return (
    <div className="page">
      {/* Navbar */}
      <header className="navbar">
        <div className="container">
          <div className="navbar-row">
                      <button className="navbar-brand" onClick={goBack}>
                          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #2563eb, #0ea5e9)' }}>
                              <Code2 />
                          </div>
                          <span className="brand-name" style={{ background: 'linear-gradient(135deg, #2563eb, #0ea5e9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                              DevLearn
                          </span>
                      </button>
                      <nav className="nav-links">
                          <button className="dark-toggle" onClick={toggleDark} title="Toggle dark mode">
                              {dark ? '☀️' : '🌙'}
                          </button>
                          <Link to="/login" className="btn btn-outline btn-sm">Sign In</Link>
                      </nav>
          </div>
        </div>
      </header>

      {view === 'home' ? (
        <>
          {/* Hero */}
          <section className="hero">
            <div className="hero-blob hero-blob-a" />
            <div className="hero-blob hero-blob-b" />
            <div className="hero-inner">
              <div className="hero-pill"><Sparkles /> Learn by Building</div>
              <h1 className="hero-title">
                Master <span className="gradient-text">Web Development</span><br />Step by Step
              </h1>
              <p className="hero-subtitle">
                A complete interactive guide to React, components, state management, and building
                real web applications — with a full C# ASP.NET Core backend.
              </p>
              <div className="hero-cta">
                <button className="btn btn-primary btn-xl" onClick={() => startLesson(CONCEPTS[0].id)}>
                  <BookOpen /> Start Learning
                </button>
                <Link to="/lessons" className="btn btn-outline btn-xl">
                  <Code2 /> View All Lessons
                </Link>
              </div>
              <div className="hero-stats">
                <div style={{ textAlign: 'center' }}>
                  <div className="hero-stat-val">8+</div>
                  <div className="hero-stat-lbl">Core Concepts</div>
                </div>
                <div className="hero-divider" />
                <div style={{ textAlign: 'center' }}>
                  <div className="hero-stat-val">15+</div>
                  <div className="hero-stat-lbl">Code Examples</div>
                </div>
                <div className="hero-divider" />
                <div style={{ textAlign: 'center' }}>
                  <div className="hero-stat-val">100%</div>
                  <div className="hero-stat-lbl">Interactive</div>
                </div>
              </div>
            </div>
          </section>

          {/* Concepts grid */}
          <section style={{ padding: '5rem 1.25rem' }}>
            <div className="container">
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', fontWeight: 700, marginBottom: '.75rem' }}>
                  Core Concepts to Master
                </h2>
                <p style={{ fontSize: '1.0625rem', color: 'var(--muted-fg)', maxWidth: '560px', margin: '0 auto' }}>
                  Each concept builds on the previous one. Start from the beginning or jump to any topic.
                </p>
              </div>
              <div className="concepts-grid">
                {CONCEPTS.map((c, i) => {
                  const { Icon } = c
                  return (
                    <button key={c.id} className="concept-card"
                      style={{ animationDelay: `${i * 60}ms` }}
                      onClick={() => startLesson(c.id)}>
                      <div className="concept-icon"><Icon /></div>
                      <div className="concept-level">{c.level}</div>
                      <div className="concept-title">{c.title}</div>
                      <div className="concept-desc">{c.desc}</div>
                    </button>
                  )
                })}
              </div>

              {completed.length > 0 && (
                <div style={{ maxWidth: '420px', margin: '4rem auto 0' }}>
                  <ProgressTracker completed={completed} current={null} />
                </div>
              )}
            </div>
          </section>

          {/* Footer CTA */}
          <section style={{ padding: '4rem 1.25rem', background: 'var(--muted)' }}>
            <div className="container" style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 700, marginBottom: '.75rem' }}>
                Ready to Build Something Amazing?
              </h2>
              <p style={{ color: 'var(--muted-fg)', maxWidth: '520px', margin: '0 auto 2rem', fontSize: '1rem' }}>
                The best way to learn is by doing. Start with the fundamentals and work up to complete web applications.
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', padding: '.5rem 1.25rem', borderRadius: '99px', background: 'var(--primary-dim)', color: 'var(--primary)', fontWeight: 600 }}>
                Happy Coding! 🚀
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer style={{ padding: '2rem 1.25rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-fg)', fontSize: '.875rem' }}>
            Built with React + Plain CSS + JavaScript frontend · C# ASP.NET Core backend · SQL Server database
          </footer>
        </>
      ) : (
        /* Lesson viewer */
        <LessonViewer
          lessonId={currentId}
          onBack={goBack} onNext={goNext} onPrevious={goPrev}
          hasNext={hasNext} hasPrevious={hasPrev}
        />
      )}
    </div>
  )
}

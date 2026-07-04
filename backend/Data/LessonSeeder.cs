using DevLearn.Data;
using DevLearn.Models;
using Microsoft.EntityFrameworkCore;

namespace DevLearn.Data
{
    public static class LessonSeeder
    {
        public static async Task SeedAsync(AppDbContext db)
        {
            if (await db.Lessons.AnyAsync()) return;

            var lessons = new List<Lesson>
            {
                // ── COURSE 1: HTML & CSS Fundamentals ──────────────────
                new Lesson {
                    Title = "HTML Structure & Semantic Tags",
                    Category = "HTML & CSS",
                    Duration = "20 min",
                    OrderIndex = 1,
                    Content = "HTML (HyperText Markup Language) is the backbone of every webpage. It defines the structure and meaning of content.\nSemantic tags like <header>, <nav>, <main>, <article>, <section>, and <footer> describe the purpose of content — not just how it looks.\nUsing semantic HTML improves accessibility, SEO, and makes your code easier to read and maintain.\nScreen readers rely on semantic tags to help visually impaired users navigate your page.",
                    CodeExample = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>My Page</title>\n</head>\n<body>\n  <header>\n    <nav>\n      <a href=\"/\">Home</a>\n      <a href=\"/about\">About</a>\n    </nav>\n  </header>\n  <main>\n    <article>\n      <h1>Welcome to My Site</h1>\n      <p>This is semantic HTML.</p>\n    </article>\n  </main>\n  <footer>\n    <p>&copy; 2025 MyApp</p>\n  </footer>\n</body>\n</html>"
                },
                new Lesson {
                    Title = "CSS Selectors & Specificity",
                    Category = "HTML & CSS",
                    Duration = "22 min",
                    OrderIndex = 2,
                    Content = "CSS selectors target HTML elements so you can apply styles. Understanding selector types is essential for writing clean, predictable CSS.\nSpecificity determines which CSS rule wins when multiple rules target the same element. It is calculated as: inline styles > IDs > classes > elements.\nThe specificity score is written as (a, b, c) where a=inline, b=ID count, c=class+element count.\nAvoid overusing !important — it breaks the natural cascade and makes debugging harder.",
                    CodeExample = "/* Element selector — specificity: (0,0,1) */\np { color: black; }\n\n/* Class selector — specificity: (0,1,0) */\n.highlight { color: yellow; }\n\n/* ID selector — specificity: (1,0,0) */\n#hero { color: blue; }\n\n/* Chained selector — specificity: (0,1,1) */\nsection.active { background: green; }\n\n/* Pseudo-class — specificity: (0,1,0) */\na:hover { text-decoration: underline; }\n\n/* Attribute selector — specificity: (0,1,0) */\ninput[type=\"text\"] { border: 1px solid #ccc; }"
                },
                new Lesson {
                    Title = "Box Model & Layout",
                    Category = "HTML & CSS",
                    Duration = "18 min",
                    OrderIndex = 3,
                    Content = "Every HTML element is a rectangular box. The CSS Box Model describes how the size of that box is calculated.\nThe box model has four layers: content (the actual text/image), padding (space inside the border), border (the outline), and margin (space outside the border).\nBy default, width and height only apply to the content area. Setting box-sizing: border-box makes width include padding and border — this is almost always what you want.\nUse margin: auto to horizontally center a block element inside its parent.",
                    CodeExample = "/* Apply border-box globally — best practice */\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n.card {\n  width: 300px;\n  padding: 20px;       /* space inside */\n  border: 2px solid #ccc;\n  margin: 16px auto;   /* centered horizontally */\n  background: white;\n}\n\n/* Without border-box: total width = 300 + 40 + 4 = 344px */\n/* With border-box:    total width = 300px exactly */"
                },
                new Lesson {
                    Title = "Flexbox Complete Guide",
                    Category = "HTML & CSS",
                    Duration = "28 min",
                    OrderIndex = 4,
                    Content = "Flexbox is a one-dimensional layout system — it arranges items in a row or column.\nThe parent element becomes the flex container with display: flex. Its children become flex items.\nKey container properties: flex-direction, justify-content (main axis), align-items (cross axis), flex-wrap, gap.\nKey item properties: flex-grow, flex-shrink, flex-basis, align-self, order.\nFlexbox is perfect for navbars, card rows, centering content, and any single-axis layout.",
                    CodeExample = "/* Navbar with flexbox */\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n  background: #1d4ed8;\n  color: white;\n}\n\n/* Card row */\n.card-row {\n  display: flex;\n  gap: 1.5rem;\n  flex-wrap: wrap;   /* wraps on small screens */\n}\n\n.card-row .card {\n  flex: 1 1 280px;   /* grow, shrink, min-width */\n}\n\n/* Perfect centering */\n.center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}"
                },
                new Lesson {
                    Title = "CSS Grid Complete Guide",
                    Category = "HTML & CSS",
                    Duration = "30 min",
                    OrderIndex = 5,
                    Content = "CSS Grid is a two-dimensional layout system — it handles both rows and columns simultaneously.\nDefine columns with grid-template-columns and rows with grid-template-rows. The fr unit represents a fraction of available space.\nItems can span multiple cells using grid-column and grid-row. Named areas with grid-template-areas make complex layouts readable.\nGrid is perfect for page layouts, dashboards, image galleries, and any two-dimensional design.",
                    CodeExample = "/* Basic grid */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1.5rem;\n}\n\n/* Responsive grid — no media queries needed */\n.auto-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1rem;\n}\n\n/* Named areas layout */\n.page {\n  display: grid;\n  grid-template-areas:\n    'header header'\n    'sidebar main'\n    'footer footer';\n  grid-template-columns: 240px 1fr;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n}\n\n.header { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main   { grid-area: main; }\n.footer { grid-area: footer; }"
                },
                new Lesson {
                    Title = "Responsive Design & Media Queries",
                    Category = "HTML & CSS",
                    Duration = "25 min",
                    OrderIndex = 6,
                    Content = "Responsive design ensures your app looks great on all screen sizes — phones, tablets, and desktops.\nMedia queries apply CSS rules only when certain conditions are met, like screen width.\nAlways design mobile-first: write base styles for small screens, then add media queries for larger screens.\nCommon breakpoints: 480px (mobile), 768px (tablet), 1024px (laptop), 1280px (desktop).\nUse relative units like %, em, rem, vw, vh instead of fixed px for truly fluid layouts.",
                    CodeExample = "/* Mobile first — base styles for small screens */\n.container {\n  width: 100%;\n  padding: 1rem;\n}\n\n.grid {\n  display: grid;\n  grid-template-columns: 1fr;   /* single column on mobile */\n  gap: 1rem;\n}\n\n/* Tablet */\n@media (min-width: 768px) {\n  .container { padding: 1.5rem; }\n  .grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n/* Desktop */\n@media (min-width: 1024px) {\n  .container { max-width: 1200px; margin: 0 auto; }\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}\n\n/* Fluid typography */\nh1 { font-size: clamp(1.5rem, 4vw, 3rem); }"
                },
                new Lesson {
                    Title = "CSS Variables & Custom Properties",
                    Category = "HTML & CSS",
                    Duration = "18 min",
                    OrderIndex = 7,
                    Content = "CSS custom properties (variables) let you store reusable values — colors, spacing, fonts — in one place.\nDeclare them on :root to make them globally available. Access them with var().\nVariables can be overridden locally for theming (like dark mode). They update dynamically with JavaScript.\nCombining CSS variables with a design system makes maintaining large projects much easier.",
                    CodeExample = "/* Define variables on :root */\n:root {\n  --color-primary: #2563eb;\n  --color-bg: #f8fafc;\n  --color-text: #1e293b;\n  --spacing-sm: 8px;\n  --spacing-md: 16px;\n  --spacing-lg: 32px;\n  --radius: 8px;\n  --shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n/* Dark mode override */\n[data-theme='dark'] {\n  --color-bg: #0f172a;\n  --color-text: #e2e8f0;\n}\n\n/* Use variables */\n.btn {\n  background: var(--color-primary);\n  padding: var(--spacing-sm) var(--spacing-md);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow);\n}"
                },
                new Lesson {
                    Title = "Forms & Input Styling",
                    Category = "HTML & CSS",
                    Duration = "20 min",
                    OrderIndex = 8,
                    Content = "Forms are how users interact with your application. Styling them well improves usability and trust.\nAlways use <label> elements linked to inputs via htmlFor/for — this improves accessibility and click targets.\nStyle focus states clearly so keyboard users know which field is active. Never remove outline without replacing it.\nGroup related fields with <fieldset> and use <legend> to describe the group.",
                    CodeExample = "/* Clean form styles */\n.form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 1.25rem;\n}\n\n.form-label {\n  font-weight: 600;\n  font-size: 0.875rem;\n  color: #374151;\n}\n\n.form-input {\n  padding: 10px 14px;\n  border: 1.5px solid #d1d5db;\n  border-radius: 8px;\n  font-size: 1rem;\n  transition: border-color 0.2s, box-shadow 0.2s;\n  outline: none;\n}\n\n.form-input:focus {\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);\n}\n\n.form-input:invalid {\n  border-color: #ef4444;\n}"
                },
                new Lesson {
                    Title = "CSS Animations & Transitions",
                    Category = "HTML & CSS",
                    Duration = "22 min",
                    OrderIndex = 9,
                    Content = "CSS transitions smoothly animate property changes — like hover effects — without JavaScript.\nCSS animations use @keyframes to define multi-step animations that run automatically.\nUse transform (translate, scale, rotate) and opacity for performant animations — they run on the GPU.\nRespect user preferences with prefers-reduced-motion media query to avoid causing discomfort.",
                    CodeExample = "/* Transition on hover */\n.btn {\n  background: #2563eb;\n  transform: translateY(0);\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.btn:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(37,99,235,0.3);\n}\n\n/* Keyframe animation */\n@keyframes fadeSlideIn {\n  from { opacity: 0; transform: translateY(20px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n.card {\n  animation: fadeSlideIn 0.4s ease-out forwards;\n}\n\n/* Respect user preferences */\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}"
                },
                new Lesson {
                    Title = "CSS Best Practices & Architecture",
                    Category = "HTML & CSS",
                    Duration = "20 min",
                    OrderIndex = 10,
                    Content = "Writing CSS that scales requires methodology and discipline. Without structure, CSS becomes hard to maintain.\nBEM (Block Element Modifier) is a popular naming convention: .block__element--modifier.\nKeep specificity low — prefer class selectors over IDs. Avoid deeply nested selectors.\nOrganize CSS by: reset/base, tokens/variables, layout, components, utilities. This separation makes large projects manageable.",
                    CodeExample = "/* BEM naming convention */\n/* Block */\n.card { background: white; border-radius: 8px; }\n\n/* Element */\n.card__title { font-size: 1.25rem; font-weight: 700; }\n.card__body  { padding: 1rem; }\n.card__footer { border-top: 1px solid #eee; }\n\n/* Modifier */\n.card--featured { border: 2px solid #2563eb; }\n.card--dark     { background: #1e293b; color: white; }\n\n/* Utility classes */\n.mt-4  { margin-top: 1rem; }\n.flex  { display: flex; }\n.hidden { display: none; }\n\n/* Reset */\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }"
                },

                // ── COURSE 2: JavaScript Fundamentals ──────────────────
                new Lesson {
                    Title = "Variables, Data Types & Operators",
                    Category = "JavaScript",
                    Duration = "22 min",
                    OrderIndex = 11,
                    Content = "JavaScript has three ways to declare variables: var (old, avoid), let (block-scoped, reassignable), and const (block-scoped, not reassignable).\nThe main data types are: string, number, boolean, null, undefined, object, and symbol.\nType coercion can cause bugs — use === (strict equality) instead of == (loose equality) to avoid unexpected comparisons.\nTemplate literals (backticks) allow embedded expressions and multi-line strings.",
                    CodeExample = "// Variable declarations\nconst name = 'Alice';      // cannot be reassigned\nlet age = 25;              // can be reassigned\n// var count = 0;          // avoid — function scoped\n\n// Data types\nconst str    = 'hello';         // string\nconst num    = 42;              // number\nconst bool   = true;           // boolean\nconst empty  = null;           // intentional empty\nconst undef  = undefined;      // no value assigned\nconst obj    = { x: 1 };       // object\nconst arr    = [1, 2, 3];      // array (also object)\n\n// Strict equality\nconsole.log(0 == '0');   // true  ← dangerous!\nconsole.log(0 === '0');  // false ← correct\n\n// Template literals\nconst greeting = `Hello, ${name}! You are ${age} years old.`;"
                },
                new Lesson {
                    Title = "Functions & Scope",
                    Category = "JavaScript",
                    Duration = "25 min",
                    OrderIndex = 12,
                    Content = "Functions are reusable blocks of code. JavaScript has several ways to define them: function declarations, function expressions, and arrow functions.\nScope determines where variables are accessible. Variables declared with let and const are block-scoped. var is function-scoped.\nClosure is when a function remembers variables from its outer scope even after that outer function has returned. This is a fundamental and powerful JavaScript concept.\nArrow functions don't have their own 'this' — they inherit it from the enclosing scope.",
                    CodeExample = "// Function declaration — hoisted\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\n// Arrow function\nconst double = (n) => n * 2;\n\n// Default parameters\nconst add = (a, b = 0) => a + b;\n\n// Rest parameters\nconst sum = (...nums) => nums.reduce((a, b) => a + b, 0);\nconsole.log(sum(1, 2, 3, 4)); // 10\n\n// Closure example\nfunction makeCounter() {\n  let count = 0;          // remembered by inner function\n  return () => ++count;   // closure over 'count'\n}\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2\nconsole.log(counter()); // 3"
                },
                new Lesson {
                    Title = "Arrays & Array Methods",
                    Category = "JavaScript",
                    Duration = "28 min",
                    OrderIndex = 13,
                    Content = "Arrays store ordered collections of values. JavaScript arrays are dynamic — they can hold mixed types and grow/shrink at runtime.\nModern array methods like map, filter, reduce, find, and forEach make data transformation clean and readable.\nmap returns a new array of transformed values. filter returns elements that pass a test. reduce accumulates values into a single result.\nSpread operator (...) copies arrays and merges them. Destructuring unpacks values into variables.",
                    CodeExample = "const students = [\n  { name: 'Alice', score: 92 },\n  { name: 'Bob',   score: 74 },\n  { name: 'Carol', score: 88 },\n];\n\n// map — transform each item\nconst names = students.map(s => s.name);\n// ['Alice', 'Bob', 'Carol']\n\n// filter — keep items that pass test\nconst passing = students.filter(s => s.score >= 80);\n// [Alice, Carol]\n\n// find — first match\nconst top = students.find(s => s.score > 90);\n// { name: 'Alice', score: 92 }\n\n// reduce — accumulate\nconst total = students.reduce((sum, s) => sum + s.score, 0);\n// 254\n\n// Spread & destructuring\nconst [first, ...rest] = students;\nconst allStudents = [...students, { name: 'Dave', score: 95 }];"
                },
                new Lesson {
                    Title = "Objects & Prototypes",
                    Category = "JavaScript",
                    Duration = "26 min",
                    OrderIndex = 14,
                    Content = "Objects are key-value pairs. They are the most important data structure in JavaScript — almost everything is an object.\nDestructuring lets you extract properties into variables cleanly. The spread operator copies object properties.\nPrototypes are JavaScript's inheritance mechanism. Every object has a prototype chain it uses to look up properties.\nES6 classes provide a cleaner syntax for working with prototypes and inheritance.",
                    CodeExample = "// Object creation\nconst user = {\n  name: 'Alice',\n  age: 25,\n  greet() { return `Hi, I'm ${this.name}`; }\n};\n\n// Destructuring\nconst { name, age } = user;\n\n// Spread — shallow copy\nconst updated = { ...user, age: 26 };\n\n// ES6 Class\nclass Animal {\n  constructor(name, sound) {\n    this.name = name;\n    this.sound = sound;\n  }\n  speak() { return `${this.name} says ${this.sound}`; }\n}\n\nclass Dog extends Animal {\n  constructor(name) {\n    super(name, 'woof');\n  }\n  fetch() { return `${this.name} fetches the ball!`; }\n}\n\nconst dog = new Dog('Rex');\nconsole.log(dog.speak());  // Rex says woof\nconsole.log(dog.fetch());  // Rex fetches the ball!"
                },
                new Lesson {
                    Title = "DOM Manipulation",
                    Category = "JavaScript",
                    Duration = "28 min",
                    OrderIndex = 15,
                    Content = "The DOM (Document Object Model) is a tree representation of your HTML that JavaScript can read and modify.\nUse querySelector and querySelectorAll to select elements. Use getElementById for speed when targeting by ID.\nModify content with textContent or innerHTML. Change styles via element.style or classList. Create elements with createElement and append with appendChild.\nAvoid innerHTML with user-generated content — it can cause XSS security vulnerabilities.",
                    CodeExample = "// Select elements\nconst btn = document.querySelector('#submit-btn');\nconst cards = document.querySelectorAll('.card');\n\n// Read & write content\nconst title = document.querySelector('h1');\ntitle.textContent = 'New Title';  // safe\n// title.innerHTML = '<b>Bold</b>'; // risky with user input\n\n// Classes\nbtn.classList.add('active');\nbtn.classList.remove('disabled');\nbtn.classList.toggle('hidden');\n\n// Attributes\nbtn.setAttribute('aria-label', 'Submit form');\nbtn.disabled = true;\n\n// Create & insert\nconst li = document.createElement('li');\nli.textContent = 'New item';\ndocument.querySelector('ul').appendChild(li);\n\n// Remove\nli.remove();"
                },
                new Lesson {
                    Title = "Events & Event Listeners",
                    Category = "JavaScript",
                    Duration = "24 min",
                    OrderIndex = 16,
                    Content = "Events are signals that something happened — a click, keypress, scroll, resize, or form submission.\nUse addEventListener to attach handlers. Always prefer it over inline onclick attributes — it's cleaner and allows multiple handlers.\nEvent delegation attaches one listener to a parent instead of many listeners to children — much more efficient for dynamic lists.\nThe event object contains useful information: event.target (the element clicked), event.key (key pressed), event.preventDefault() to stop default behavior.",
                    CodeExample = "// Basic event listener\nconst btn = document.querySelector('#btn');\nbtn.addEventListener('click', (e) => {\n  console.log('Clicked!', e.target);\n});\n\n// Prevent default (stop form submit / link navigation)\ndocument.querySelector('form').addEventListener('submit', (e) => {\n  e.preventDefault();\n  console.log('Form submitted without reload');\n});\n\n// Event delegation — one listener for many children\ndocument.querySelector('#list').addEventListener('click', (e) => {\n  if (e.target.matches('li')) {\n    e.target.classList.toggle('done');\n  }\n});\n\n// Keyboard events\ndocument.addEventListener('keydown', (e) => {\n  if (e.key === 'Escape') closeModal();\n  if (e.ctrlKey && e.key === 's') saveDocument();\n});"
                },
                new Lesson {
                    Title = "Async JavaScript & Promises",
                    Category = "JavaScript",
                    Duration = "30 min",
                    OrderIndex = 17,
                    Content = "JavaScript is single-threaded — it can only do one thing at a time. Async operations like network requests run in the background and call back when done.\nCallbacks were the original solution but lead to 'callback hell' — deeply nested, hard to read code.\nPromises represent a value that will be available in the future. They have three states: pending, fulfilled, or rejected.\nasync/await is syntactic sugar over Promises — it makes async code read like synchronous code and is the modern standard.",
                    CodeExample = "// Promise basics\nconst fetchUser = (id) => {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (id > 0) resolve({ id, name: 'Alice' });\n      else reject(new Error('Invalid ID'));\n    }, 1000);\n  });\n};\n\n// Promise chaining\nfetchUser(1)\n  .then(user => console.log(user))\n  .catch(err => console.error(err));\n\n// async/await — modern and clean\nasync function loadUser(id) {\n  try {\n    const user = await fetchUser(id);\n    console.log(user);\n  } catch (err) {\n    console.error('Failed:', err.message);\n  }\n}\n\n// Run multiple promises in parallel\nconst [users, posts] = await Promise.all([\n  fetchUsers(),\n  fetchPosts()\n]);"
                },
                new Lesson {
                    Title = "Fetch API & REST APIs",
                    Category = "JavaScript",
                    Duration = "28 min",
                    OrderIndex = 18,
                    Content = "The Fetch API is the modern way to make HTTP requests from JavaScript. It returns Promises, works perfectly with async/await.\nREST APIs use HTTP methods: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).\nAlways check response.ok before parsing — a 404 or 500 response does not throw automatically.\nSet the Content-Type header when sending JSON. Include Authorization header for authenticated endpoints.",
                    CodeExample = "const API = 'https://api.example.com';\n\n// GET request\nasync function getUsers() {\n  const res = await fetch(`${API}/users`);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}\n\n// POST request\nasync function createUser(data) {\n  const res = await fetch(`${API}/users`, {\n    method: 'POST',\n    headers: {\n      'Content-Type': 'application/json',\n      'Authorization': `Bearer ${token}`\n    },\n    body: JSON.stringify(data)\n  });\n  if (!res.ok) throw new Error('Failed to create user');\n  return res.json();\n}\n\n// DELETE request\nasync function deleteUser(id) {\n  const res = await fetch(`${API}/users/${id}`, {\n    method: 'DELETE',\n    headers: { 'Authorization': `Bearer ${token}` }\n  });\n  return res.ok;\n}"
                },
                new Lesson {
                    Title = "ES6+ Modern JavaScript Features",
                    Category = "JavaScript",
                    Duration = "26 min",
                    OrderIndex = 19,
                    Content = "ES6 (2015) and later versions added powerful features that transformed JavaScript development.\nDestructuring, spread/rest operators, template literals, and default parameters make code more expressive.\nOptional chaining (?.) safely accesses nested properties without errors. Nullish coalescing (??) provides fallback values.\nModules (import/export) allow splitting code across files. This is the foundation of modern JavaScript development.",
                    CodeExample = "// Optional chaining\nconst city = user?.address?.city ?? 'Unknown';\n\n// Nullish coalescing\nconst name = user.name ?? 'Anonymous';\n\n// Logical assignment\nuser.score ??= 0;     // assign if null/undefined\nuser.active ||= true; // assign if falsy\n\n// Array/Object destructuring with defaults\nconst { name = 'Guest', role = 'user' } = profile;\nconst [first = 0, second = 0] = scores;\n\n// Dynamic object keys\nconst key = 'username';\nconst obj = { [key]: 'alice' }; // { username: 'alice' }\n\n// Short method syntax\nconst api = {\n  async getUser(id) { return fetch(`/users/${id}`); },\n  async createUser(data) { /* ... */ }\n};\n\n// Tagged template literals\nconst query = gql`\n  query GetUser($id: ID!) {\n    user(id: $id) { name email }\n  }\n`;"
                },
                new Lesson {
                    Title = "Error Handling & Debugging",
                    Category = "JavaScript",
                    Duration = "22 min",
                    OrderIndex = 20,
                    Content = "Errors are inevitable. Handling them gracefully prevents your app from crashing and gives users helpful feedback.\nUse try/catch/finally for synchronous and async code. Always catch errors in async functions.\nCustom error classes extend Error to add context — like status codes or error types.\nThe browser DevTools debugger lets you set breakpoints, inspect variables, and step through code — much more powerful than console.log.",
                    CodeExample = "// Basic try/catch\ntry {\n  const data = JSON.parse(invalidJson);\n} catch (err) {\n  console.error('Parse failed:', err.message);\n} finally {\n  setLoading(false); // always runs\n}\n\n// Custom error class\nclass ApiError extends Error {\n  constructor(message, status) {\n    super(message);\n    this.name = 'ApiError';\n    this.status = status;\n  }\n}\n\n// Async error handling\nasync function fetchData(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new ApiError('Not found', 404);\n    return await res.json();\n  } catch (err) {\n    if (err instanceof ApiError) {\n      showToast(`Error ${err.status}: ${err.message}`);\n    } else {\n      showToast('Network error — check your connection');\n    }\n    throw err; // re-throw so caller knows\n  }\n}"
                },
                new Lesson {
                    Title = "Local Storage & Browser APIs",
                    Category = "JavaScript",
                    Duration = "20 min",
                    OrderIndex = 21,
                    Content = "Browsers provide powerful built-in APIs beyond the DOM. Understanding them lets you build richer applications.\nLocalStorage persists data across sessions. SessionStorage clears when the tab closes. Both store strings only — use JSON.stringify/parse for objects.\nThe History API enables navigation without page reloads. The Clipboard API lets you copy text programmatically.\nIntersectionObserver efficiently detects when elements enter the viewport — great for lazy loading and animations.",
                    CodeExample = "// LocalStorage — persists across sessions\nlocalStorage.setItem('theme', 'dark');\nconst theme = localStorage.getItem('theme');\nlocalStorage.removeItem('theme');\n\n// Store objects\nconst user = { name: 'Alice', role: 'admin' };\nlocalStorage.setItem('user', JSON.stringify(user));\nconst stored = JSON.parse(localStorage.getItem('user'));\n\n// Clipboard API\nasync function copyToClipboard(text) {\n  await navigator.clipboard.writeText(text);\n  showToast('Copied!');\n}\n\n// IntersectionObserver — lazy load images\nconst observer = new IntersectionObserver((entries) => {\n  entries.forEach(entry => {\n    if (entry.isIntersecting) {\n      entry.target.src = entry.target.dataset.src;\n      observer.unobserve(entry.target);\n    }\n  });\n});\n\ndocument.querySelectorAll('img[data-src]')\n  .forEach(img => observer.observe(img));"
                },
                new Lesson {
                    Title = "JavaScript Modules & Tooling",
                    Category = "JavaScript",
                    Duration = "24 min",
                    OrderIndex = 22,
                    Content = "JavaScript modules let you split code across files and import only what you need. This is essential for any real application.\nES modules use import and export syntax. Named exports export multiple things. Default exports export one main thing.\nBundlers like Vite and Webpack compile and optimize your modules for the browser. They handle code splitting, tree shaking, and hot module replacement.\nnpm (Node Package Manager) is the world's largest software registry. You use it to install, manage, and publish JavaScript packages.",
                    CodeExample = "// math.js — named exports\nexport const PI = 3.14159;\nexport function add(a, b) { return a + b; }\nexport function multiply(a, b) { return a * b; }\n\n// utils.js — default export\nexport default function formatDate(date) {\n  return new Intl.DateTimeFormat('en-US').format(date);\n}\n\n// main.js — importing\nimport formatDate from './utils.js';         // default\nimport { add, multiply, PI } from './math.js'; // named\nimport * as Math from './math.js';             // namespace\n\n// Re-exporting\nexport { add, multiply } from './math.js';\n\n// Dynamic import — lazy loading\nconst { default: Chart } = await import('./Chart.js');\n\n// package.json scripts\n// npm run dev    — start dev server\n// npm run build  — production build\n// npm run test   — run tests"
                },
                new Lesson {
                    Title = "Testing with Jest",
                    Category = "JavaScript",
                    Duration = "26 min",
                    OrderIndex = 23,
                    Content = "Testing ensures your code works correctly and keeps working as you make changes.\nUnit tests test individual functions in isolation. Integration tests test how pieces work together. E2E tests simulate real user behavior.\nJest is the most popular JavaScript testing framework. It includes a test runner, assertion library, and mocking tools.\nWrite tests that describe behavior, not implementation. Follow the AAA pattern: Arrange (setup), Act (run), Assert (check).",
                    CodeExample = "// math.js\nexport const add = (a, b) => a + b;\nexport const divide = (a, b) => {\n  if (b === 0) throw new Error('Division by zero');\n  return a / b;\n};\n\n// math.test.js\nimport { add, divide } from './math';\n\ndescribe('Math utilities', () => {\n  test('add returns correct sum', () => {\n    expect(add(2, 3)).toBe(5);\n    expect(add(-1, 1)).toBe(0);\n  });\n\n  test('divide returns correct result', () => {\n    expect(divide(10, 2)).toBe(5);\n  });\n\n  test('divide throws on zero', () => {\n    expect(() => divide(10, 0)).toThrow('Division by zero');\n  });\n});\n\n// Async test\ntest('fetches user data', async () => {\n  const user = await fetchUser(1);\n  expect(user).toHaveProperty('name');\n  expect(user.id).toBe(1);\n});"
                },

                // ── COURSE 3: React Development ─────────────────────────
                new Lesson {
                    Title = "Introduction to Components",
                    Category = "React",
                    Duration = "15 min",
                    OrderIndex = 24,
                    Content = "Components are the building blocks of React applications. They are reusable pieces of UI that you combine to build complex interfaces.\nEvery button, form, card, or page in a React app is a component. React apps are essentially trees of components.\nFunction components are the modern standard — they are simpler, support hooks, and are what all new React code should use.\nComponents always start with a capital letter so React can distinguish them from HTML elements.",
                    CodeExample = "// Simple function component\nfunction Greeting({ name }) {\n  return (\n    <div>\n      <h2>Hello, {name}!</h2>\n      <p>Welcome to React.</p>\n    </div>\n  );\n}\n\n// Component with multiple props\nfunction UserCard({ name, role, avatar }) {\n  return (\n    <div className=\"card\">\n      <img src={avatar} alt={name} />\n      <h3>{name}</h3>\n      <span className=\"badge\">{role}</span>\n    </div>\n  );\n}\n\n// Composing components\nfunction App() {\n  return (\n    <div>\n      <Greeting name=\"Alice\" />\n      <UserCard name=\"Bob\" role=\"Admin\" avatar=\"/bob.jpg\" />\n    </div>\n  );\n}"
                },
                new Lesson {
                    Title = "Understanding State",
                    Category = "React",
                    Duration = "20 min",
                    OrderIndex = 25,
                    Content = "State is data that changes over time in your component. When state changes, React automatically re-renders the component.\nThe useState hook returns a pair: the current value and a setter function. Always use the setter — never mutate state directly.\nState updates may be batched — don't rely on state having updated immediately after calling the setter.\nFor state that depends on the previous value, pass a function to the setter: setState(prev => prev + 1).",
                    CodeExample = "import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  // Safe update using previous value\n  const increment = () => setCount(prev => prev + 1);\n  const decrement = () => setCount(prev => prev - 1);\n  const reset = () => setCount(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={decrement}>-</button>\n      <button onClick={reset}>Reset</button>\n      <button onClick={increment}>+</button>\n    </div>\n  );\n}\n\n// Object state\nfunction Form() {\n  const [form, setForm] = useState({ name: '', email: '' });\n\n  const update = (field) => (e) =>\n    setForm(prev => ({ ...prev, [field]: e.target.value }));\n\n  return (\n    <form>\n      <input value={form.name}  onChange={update('name')}  />\n      <input value={form.email} onChange={update('email')} />\n    </form>\n  );\n}"
                },
                new Lesson {
                    Title = "Working with Props",
                    Category = "React",
                    Duration = "18 min",
                    OrderIndex = 26,
                    Content = "Props are how components communicate. Parent components pass data down to children through props.\nProps are read-only — a child component must never modify its props. If you need to change data, lift state up to the parent.\nYou can pass any JavaScript value as a prop: strings, numbers, booleans, arrays, objects, and even functions.\nDefault prop values prevent errors when optional props are not passed.",
                    CodeExample = "// Basic props\nfunction Button({ label, onClick, variant = 'primary', disabled = false }) {\n  return (\n    <button\n      onClick={onClick}\n      disabled={disabled}\n      className={`btn btn-${variant}`}\n    >\n      {label}\n    </button>\n  );\n}\n\n// Children prop\nfunction Card({ title, children }) {\n  return (\n    <div className=\"card\">\n      <h2>{title}</h2>\n      <div className=\"card-body\">{children}</div>\n    </div>\n  );\n}\n\n// Usage\n<Card title=\"Welcome\">\n  <p>This is card content passed as children.</p>\n  <Button label=\"Click me\" onClick={() => alert('Hi!')} />\n</Card>"
                },
                new Lesson {
                    Title = "Event Handling in React",
                    Category = "React",
                    Duration = "22 min",
                    OrderIndex = 27,
                    Content = "React events are similar to DOM events but use camelCase (onClick instead of onclick) and pass event handler functions.\nAlways pass function references to handlers — not function calls. onClick={handleClick} not onClick={handleClick()}.\nSynthetic events wrap native browser events for cross-browser compatibility. They have the same API as native events.\nFor forms, always call e.preventDefault() to stop the browser from reloading the page on submit.",
                    CodeExample = "function EventExample() {\n  const handleClick = (e) => {\n    console.log('Button clicked', e.target);\n  };\n\n  const handleChange = (e) => {\n    console.log('Input value:', e.target.value);\n  };\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    const data = new FormData(e.target);\n    console.log(Object.fromEntries(data));\n  };\n\n  // Pass extra args with arrow function\n  const handleItemClick = (id) => (e) => {\n    console.log(`Item ${id} clicked`);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"email\" onChange={handleChange} />\n      <button type=\"button\" onClick={handleClick}>Click</button>\n      <button type=\"submit\">Submit</button>\n      {items.map(item => (\n        <div key={item.id} onClick={handleItemClick(item.id)}>\n          {item.name}\n        </div>\n      ))}\n    </form>\n  );\n}"
                },
                new Lesson {
                    Title = "React Hooks Deep Dive",
                    Category = "React",
                    Duration = "30 min",
                    OrderIndex = 28,
                    Content = "Hooks are functions that let you use React features inside function components without writing classes.\nuseEffect runs side effects after renders — fetching data, subscriptions, timers. Return a cleanup function to avoid memory leaks.\nuseRef creates a mutable ref that persists across renders without causing re-renders — useful for DOM access and storing previous values.\nHooks must be called at the top level — never inside conditions, loops, or nested functions.",
                    CodeExample = "import { useState, useEffect, useRef, useCallback } from 'react';\n\nfunction UserProfile({ userId }) {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const abortRef = useRef(null);\n\n  useEffect(() => {\n    // Cleanup previous request\n    abortRef.current?.abort();\n    abortRef.current = new AbortController();\n\n    async function fetchUser() {\n      try {\n        setLoading(true);\n        const res = await fetch(`/api/users/${userId}`, {\n          signal: abortRef.current.signal\n        });\n        setUser(await res.json());\n      } catch (err) {\n        if (err.name !== 'AbortError') console.error(err);\n      } finally {\n        setLoading(false);\n      }\n    }\n\n    fetchUser();\n    return () => abortRef.current?.abort(); // cleanup\n  }, [userId]); // re-run when userId changes\n\n  if (loading) return <p>Loading...</p>;\n  return <h2>{user?.name}</h2>;\n}"
                },
                new Lesson {
                    Title = "Styling in React",
                    Category = "React",
                    Duration = "15 min",
                    OrderIndex = 29,
                    Content = "React supports multiple styling approaches. Plain CSS imported into components is simple and works everywhere.\nInline styles use JavaScript objects — useful for dynamic values. CSS Modules scope styles to a single component, preventing conflicts.\nConditionally apply classes with template literals or the classnames library.\nFor theming at scale, CSS custom properties (variables) work seamlessly with React and enable dark mode.",
                    CodeExample = "// Inline styles\nconst style = {\n  color: isActive ? 'blue' : 'gray',\n  fontSize: '1rem',\n  marginTop: 8,  // px is default for numbers\n};\n<div style={style}>Styled</div>\n\n// Dynamic class names\n<button className={`btn ${isActive ? 'btn-primary' : 'btn-outline'}`}>\n  Click\n</button>\n\n// CSS Modules\nimport styles from './Card.module.css';\n<div className={styles.card}>\n  <h2 className={styles.title}>Title</h2>\n</div>\n\n// CSS variables for theming\n// In index.css: --color-primary: #2563eb;\n<button style={{ background: 'var(--color-primary)' }}>\n  Themed Button\n</button>"
                },
                new Lesson {
                    Title = "React Router & Navigation",
                    Category = "React",
                    Duration = "25 min",
                    OrderIndex = 30,
                    Content = "React Router enables multi-page navigation in single-page applications without full page reloads.\nWrap your app in BrowserRouter. Use Routes and Route to define paths. Link replaces anchor tags for internal navigation.\nuseParams extracts URL parameters. useNavigate does programmatic navigation. useLocation accesses the current URL.\nNested routes allow complex layouts where child routes render inside parent components.",
                    CodeExample = "import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';\n\n// App.jsx\nfunction App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/lessons\" element={<Lessons />} />\n        <Route path=\"/lessons/:id\" element={<LessonDetail />} />\n        <Route path=\"*\" element={<NotFound />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}\n\n// LessonDetail.jsx\nfunction LessonDetail() {\n  const { id } = useParams();          // get :id from URL\n  const navigate = useNavigate();\n\n  const goBack = () => navigate(-1);   // browser back\n  const goHome = () => navigate('/');  // redirect\n\n  return (\n    <div>\n      <button onClick={goBack}>← Back</button>\n      <h1>Lesson {id}</h1>\n      <Link to={`/lessons/${+id + 1}`}>Next →</Link>\n    </div>\n  );\n}"
                },
                new Lesson {
                    Title = "Forms & Validation in React",
                    Category = "React",
                    Duration = "28 min",
                    OrderIndex = 31,
                    Content = "Controlled components bind form values to React state — every keystroke updates state and state drives the input value.\nValidate on submit and show inline error messages. Check required fields, email format, password length, etc.\nFor complex forms with many fields, consider a custom useForm hook to reduce repetition.\nAlways handle loading and error states to give users feedback during form submission.",
                    CodeExample = "import { useState } from 'react';\n\nfunction RegisterForm() {\n  const [form, setForm] = useState({ name: '', email: '', password: '' });\n  const [errors, setErrors] = useState({});\n  const [loading, setLoading] = useState(false);\n\n  const update = (field) => (e) =>\n    setForm(prev => ({ ...prev, [field]: e.target.value }));\n\n  function validate() {\n    const errs = {};\n    if (!form.name.trim()) errs.name = 'Name is required';\n    if (!form.email.includes('@')) errs.email = 'Valid email required';\n    if (form.password.length < 8) errs.password = 'Min 8 characters';\n    return errs;\n  }\n\n  async function handleSubmit(e) {\n    e.preventDefault();\n    const errs = validate();\n    if (Object.keys(errs).length) { setErrors(errs); return; }\n\n    setLoading(true);\n    try {\n      await register(form);\n      navigate('/dashboard');\n    } catch (err) {\n      setErrors({ submit: err.message });\n    } finally { setLoading(false); }\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input value={form.name} onChange={update('name')} />\n      {errors.name && <p className=\"error\">{errors.name}</p>}\n      <button disabled={loading}>{loading ? 'Saving...' : 'Register'}</button>\n    </form>\n  );\n}"
                },
                new Lesson {
                    Title = "Context API & Global State",
                    Category = "React",
                    Duration = "26 min",
                    OrderIndex = 32,
                    Content = "The Context API solves prop drilling — passing props through many layers of components just to reach a deeply nested child.\nCreate a context with createContext. Wrap your app (or a subtree) in the Provider. Any descendant can access the value with useContext.\nContext is great for: auth state, theme, language, shopping cart, and other truly global data.\nFor complex state logic, combine Context with useReducer — this gives you a Redux-like pattern without extra libraries.",
                    CodeExample = "import { createContext, useContext, useState } from 'react';\n\n// 1. Create context\nconst AuthContext = createContext(null);\n\n// 2. Create provider\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n\n  async function login(email, password) {\n    const data = await apiLogin(email, password);\n    setUser(data.user);\n    localStorage.setItem('token', data.token);\n  }\n\n  function logout() {\n    setUser(null);\n    localStorage.removeItem('token');\n  }\n\n  return (\n    <AuthContext.Provider value={{ user, login, logout }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\n// 3. Custom hook for easy access\nexport function useAuth() {\n  return useContext(AuthContext);\n}\n\n// 4. Use anywhere in the tree\nfunction Navbar() {\n  const { user, logout } = useAuth();\n  return (\n    <nav>\n      <span>Hello, {user?.name}</span>\n      <button onClick={logout}>Sign Out</button>\n    </nav>\n  );\n}"
                },
                new Lesson {
                    Title = "Custom Hooks",
                    Category = "React",
                    Duration = "24 min",
                    OrderIndex = 33,
                    Content = "Custom hooks extract reusable stateful logic from components into standalone functions.\nA custom hook is just a function whose name starts with 'use' and that calls other hooks inside.\nThey let you share logic between components without changing the component hierarchy.\nCommon custom hooks: useFetch, useLocalStorage, useDebounce, useWindowSize, useForm, useToggle.",
                    CodeExample = "// useFetch — reusable data fetching\nfunction useFetch(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    setLoading(true);\n    fetch(url)\n      .then(r => r.json())\n      .then(setData)\n      .catch(setError)\n      .finally(() => setLoading(false));\n  }, [url]);\n\n  return { data, loading, error };\n}\n\n// useLocalStorage — synced with localStorage\nfunction useLocalStorage(key, initial) {\n  const [value, setValue] = useState(\n    () => JSON.parse(localStorage.getItem(key)) ?? initial\n  );\n\n  const set = (v) => {\n    setValue(v);\n    localStorage.setItem(key, JSON.stringify(v));\n  };\n\n  return [value, set];\n}\n\n// Usage\nfunction Profile() {\n  const { data: user, loading } = useFetch('/api/me');\n  const [theme, setTheme] = useLocalStorage('theme', 'light');\n\n  if (loading) return <p>Loading...</p>;\n  return <h1>Hello, {user.name}</h1>;\n}"
                },
                new Lesson {
                    Title = "Performance Optimization",
                    Category = "React",
                    Duration = "28 min",
                    OrderIndex = 34,
                    Content = "React is fast by default, but large apps can have performance issues. Understanding when and how React re-renders is key.\nuseMemo caches expensive computed values. useCallback caches function references. React.memo prevents re-renders of pure components.\nCode splitting with React.lazy and Suspense loads components only when needed, reducing initial bundle size.\nUse the React DevTools Profiler to identify which components are slow before optimizing.",
                    CodeExample = "import { memo, useMemo, useCallback, lazy, Suspense } from 'react';\n\n// memo — skip re-render if props unchanged\nconst ExpensiveList = memo(function ExpensiveList({ items }) {\n  return <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>;\n});\n\nfunction Parent({ items, onSelect }) {\n  // useMemo — only recompute when items change\n  const sorted = useMemo(\n    () => [...items].sort((a, b) => a.name.localeCompare(b.name)),\n    [items]\n  );\n\n  // useCallback — stable function reference\n  const handleSelect = useCallback((id) => {\n    onSelect(id);\n  }, [onSelect]);\n\n  return <ExpensiveList items={sorted} onSelect={handleSelect} />;\n}\n\n// Code splitting — load lazily\nconst AdminPage = lazy(() => import('./pages/AdminPage'));\n\nfunction App() {\n  return (\n    <Suspense fallback={<p>Loading...</p>}>\n      <AdminPage />\n    </Suspense>\n  );\n}"
                },
                new Lesson {
                    Title = "Testing React Components",
                    Category = "React",
                    Duration = "26 min",
                    OrderIndex = 35,
                    Content = "React Testing Library (RTL) tests components from the user's perspective — interacting with the DOM as a user would.\nQuery elements by role, label, or text — not by class names or IDs. This makes tests resilient to implementation changes.\nuserEvent simulates real user interactions like typing and clicking. waitFor handles async operations in tests.\nTest behavior, not implementation — ask 'does it work correctly?' not 'was this function called?'.",
                    CodeExample = "import { render, screen, waitFor } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport LoginForm from './LoginForm';\n\ndescribe('LoginForm', () => {\n  test('shows error when email is empty', async () => {\n    render(<LoginForm />);\n    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));\n    expect(screen.getByText(/email is required/i)).toBeInTheDocument();\n  });\n\n  test('calls onSubmit with credentials', async () => {\n    const onSubmit = jest.fn();\n    render(<LoginForm onSubmit={onSubmit} />);\n\n    await userEvent.type(screen.getByLabelText(/email/i), 'alice@test.com');\n    await userEvent.type(screen.getByLabelText(/password/i), 'secret123');\n    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));\n\n    await waitFor(() => {\n      expect(onSubmit).toHaveBeenCalledWith({\n        email: 'alice@test.com',\n        password: 'secret123'\n      });\n    });\n  });\n});"
                },

                // ── COURSE 4: Node.js & Express ─────────────────────────
                new Lesson {
                    Title = "Introduction to Node.js",
                    Category = "Node.js",
                    Duration = "22 min",
                    OrderIndex = 36,
                    Content = "Node.js is a JavaScript runtime built on Chrome's V8 engine that lets you run JavaScript on the server.\nNode.js uses an event-driven, non-blocking I/O model — it handles many connections simultaneously without threads.\nThe Node.js ecosystem is powered by npm, the world's largest package registry with over 2 million packages.\nNode.js is excellent for APIs, real-time apps, CLI tools, and microservices.",
                    CodeExample = "// hello.js — run with: node hello.js\nconst http = require('http');\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ message: 'Hello from Node.js!' }));\n});\n\nserver.listen(3000, () => {\n  console.log('Server running at http://localhost:3000');\n});\n\n// Reading files asynchronously\nconst fs = require('fs').promises;\n\nasync function readConfig() {\n  try {\n    const data = await fs.readFile('./config.json', 'utf8');\n    return JSON.parse(data);\n  } catch (err) {\n    console.error('Could not read config:', err.message);\n    return {};\n  }\n}\n\n// Environment variables\nconst PORT = process.env.PORT || 3000;\nconst DB_URL = process.env.DATABASE_URL;"
                },
                new Lesson {
                    Title = "Express.js Fundamentals",
                    Category = "Node.js",
                    Duration = "26 min",
                    OrderIndex = 37,
                    Content = "Express is the most popular Node.js web framework. It provides routing, middleware, and utilities for building APIs.\nRoutes define how your server responds to HTTP requests. Each route has a path, HTTP method, and handler function.\nMiddleware functions run before your route handlers. They can modify the request/response or terminate the request cycle.\nOrganize routes into separate router files to keep your codebase maintainable.",
                    CodeExample = "import express from 'express';\nimport cors from 'cors';\n\nconst app = express();\n\n// Middleware\napp.use(cors());\napp.use(express.json());  // parse JSON bodies\napp.use(express.urlencoded({ extended: true }));\n\n// Simple route\napp.get('/', (req, res) => {\n  res.json({ message: 'API is running' });\n});\n\n// Route with params\napp.get('/users/:id', async (req, res) => {\n  const user = await User.findById(req.params.id);\n  if (!user) return res.status(404).json({ error: 'Not found' });\n  res.json(user);\n});\n\n// POST route\napp.post('/users', async (req, res) => {\n  const { name, email } = req.body;\n  const user = await User.create({ name, email });\n  res.status(201).json(user);\n});\n\n// Error handling middleware — must have 4 params\napp.use((err, req, res, next) => {\n  console.error(err.stack);\n  res.status(500).json({ error: 'Internal server error' });\n});\n\napp.listen(3000);"
                },
                new Lesson {
                    Title = "REST API Design",
                    Category = "Node.js",
                    Duration = "24 min",
                    OrderIndex = 38,
                    Content = "REST (Representational State Transfer) is an architectural style for designing networked APIs.\nRESTful APIs use HTTP methods semantically: GET to read, POST to create, PUT to replace, PATCH to update, DELETE to remove.\nResources are named with nouns (not verbs): /users, /lessons, /orders — not /getUsers or /createLesson.\nStatus codes communicate results: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.",
                    CodeExample = "// RESTful routes for a 'lessons' resource\n// GET    /lessons        — list all lessons\n// GET    /lessons/:id    — get one lesson\n// POST   /lessons        — create a lesson\n// PUT    /lessons/:id    — replace a lesson\n// PATCH  /lessons/:id    — update fields\n// DELETE /lessons/:id    — delete a lesson\n\nconst router = express.Router();\n\nrouter.get('/', async (req, res) => {\n  const { category, page = 1, limit = 10 } = req.query;\n  const lessons = await Lesson.find({ category })\n    .skip((page - 1) * limit).limit(limit);\n  res.json({ data: lessons, page, total: await Lesson.count() });\n});\n\nrouter.post('/', authenticate, async (req, res) => {\n  const lesson = await Lesson.create(req.body);\n  res.status(201).json(lesson);\n});\n\nrouter.patch('/:id', authenticate, async (req, res) => {\n  const lesson = await Lesson.findByIdAndUpdate(\n    req.params.id, req.body, { new: true }\n  );\n  res.json(lesson);\n});"
                },
                new Lesson {
                    Title = "Authentication & JWT",
                    Category = "Node.js",
                    Duration = "30 min",
                    OrderIndex = 39,
                    Content = "Authentication verifies who a user is. Authorization determines what they can do.\nJWT (JSON Web Token) is a compact, self-contained token for securely transmitting information between parties.\nA JWT has three parts: header (algorithm), payload (claims/data), signature (verification). They are base64 encoded and dot-separated.\nNever store sensitive data in JWTs — they are readable by anyone. Always use HTTPS. Set short expiry times and implement refresh tokens for production.",
                    CodeExample = "import jwt from 'jsonwebtoken';\nimport bcrypt from 'bcrypt';\n\nconst SECRET = process.env.JWT_SECRET;\n\n// Register\napp.post('/auth/register', async (req, res) => {\n  const { name, email, password } = req.body;\n  const hash = await bcrypt.hash(password, 12);\n  const user = await User.create({ name, email, password: hash });\n  const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: '7d' });\n  res.status(201).json({ token, user: { id: user.id, name, email } });\n});\n\n// Login\napp.post('/auth/login', async (req, res) => {\n  const user = await User.findOne({ email: req.body.email });\n  if (!user) return res.status(401).json({ error: 'Invalid credentials' });\n  const valid = await bcrypt.compare(req.body.password, user.password);\n  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });\n  const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: '7d' });\n  res.json({ token, user });\n});\n\n// Auth middleware\nexport function authenticate(req, res, next) {\n  const token = req.headers.authorization?.split(' ')[1];\n  if (!token) return res.status(401).json({ error: 'No token' });\n  try {\n    req.user = jwt.verify(token, SECRET);\n    next();\n  } catch { res.status(401).json({ error: 'Invalid token' }); }\n}"
                },
                new Lesson {
                    Title = "Database Design & SQL",
                    Category = "Node.js",
                    Duration = "28 min",
                    OrderIndex = 40,
                    Content = "A well-designed database is the foundation of any reliable application. Poor schema design causes bugs that are very hard to fix later.\nNormalization organizes data to reduce redundancy. First normal form: atomic values. Second: no partial dependencies. Third: no transitive dependencies.\nPrimary keys uniquely identify rows. Foreign keys link tables and enforce referential integrity.\nIndexes speed up read queries but slow down writes. Add indexes on columns you frequently filter or join on.",
                    CodeExample = "-- Users table\nCREATE TABLE users (\n  id          INT AUTO_INCREMENT PRIMARY KEY,\n  email       VARCHAR(255) UNIQUE NOT NULL,\n  full_name   VARCHAR(255) NOT NULL,\n  password    VARCHAR(255) NOT NULL,\n  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\n-- Lessons table\nCREATE TABLE lessons (\n  id          INT AUTO_INCREMENT PRIMARY KEY,\n  title       VARCHAR(200) NOT NULL,\n  content     TEXT NOT NULL,\n  category    VARCHAR(50),\n  order_index INT DEFAULT 0,\n  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\n-- Progress (many-to-many with extra data)\nCREATE TABLE user_progress (\n  id           INT AUTO_INCREMENT PRIMARY KEY,\n  user_id      INT NOT NULL,\n  lesson_id    INT NOT NULL,\n  is_completed BOOLEAN DEFAULT FALSE,\n  completed_at TIMESTAMP,\n  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,\n  FOREIGN KEY (lesson_id) REFERENCES lessons(id),\n  UNIQUE KEY uq_user_lesson (user_id, lesson_id)\n);\n\n-- Index for common query\nCREATE INDEX idx_progress_user ON user_progress(user_id);"
                },
                new Lesson {
                    Title = "Working with MongoDB",
                    Category = "Node.js",
                    Duration = "26 min",
                    OrderIndex = 41,
                    Content = "MongoDB is a NoSQL document database. Instead of tables and rows, it stores data as JSON-like documents in collections.\nMongoose is the most popular ODM (Object Document Mapper) for MongoDB in Node.js — it adds schemas, validation, and query helpers.\nDocuments are flexible — different documents in the same collection can have different fields.\nUse MongoDB for: content management, catalogs, user-generated content, and cases where your data structure changes frequently.",
                    CodeExample = "import mongoose from 'mongoose';\n\nawait mongoose.connect(process.env.MONGO_URI);\n\n// Define schema\nconst lessonSchema = new mongoose.Schema({\n  title:    { type: String, required: true, trim: true },\n  content:  { type: String, required: true },\n  category: { type: String, enum: ['Basics', 'Intermediate', 'Advanced'] },\n  tags:     [String],\n  author:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  views:    { type: Number, default: 0 },\n}, { timestamps: true });\n\nconst Lesson = mongoose.model('Lesson', lessonSchema);\n\n// CRUD operations\nconst lesson = await Lesson.create({ title: 'Intro', content: '...' });\nconst all = await Lesson.find({ category: 'Basics' }).sort('-createdAt');\nconst one = await Lesson.findById(id).populate('author', 'name email');\nawait Lesson.findByIdAndUpdate(id, { title: 'Updated' }, { new: true });\nawait Lesson.findByIdAndDelete(id);\n\n// Query\nconst recent = await Lesson.find({\n  createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }\n}).limit(10);"
                },
                new Lesson {
                    Title = "File Uploads & Storage",
                    Category = "Node.js",
                    Duration = "22 min",
                    OrderIndex = 42,
                    Content = "File uploads are a common feature — profile photos, documents, images. Multer is the standard middleware for handling multipart/form-data in Express.\nAlways validate file type and size on the server — never trust client-side validation alone.\nFor production, store files on cloud storage (AWS S3, Cloudinary, Google Cloud Storage) rather than your server's disk.\nReturn a URL to the stored file that your frontend can use to display it.",
                    CodeExample = "import multer from 'multer';\nimport path from 'path';\n\n// Configure storage\nconst storage = multer.diskStorage({\n  destination: './uploads/',\n  filename: (req, file, cb) => {\n    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);\n    cb(null, unique + path.extname(file.originalname));\n  }\n});\n\n// File filter\nconst fileFilter = (req, file, cb) => {\n  const allowed = ['image/jpeg', 'image/png', 'image/webp'];\n  if (allowed.includes(file.mimetype)) cb(null, true);\n  else cb(new Error('Only images allowed'), false);\n};\n\nconst upload = multer({\n  storage,\n  fileFilter,\n  limits: { fileSize: 5 * 1024 * 1024 } // 5MB\n});\n\n// Route\napp.post('/profile/photo', authenticate, upload.single('photo'), (req, res) => {\n  if (!req.file) return res.status(400).json({ error: 'No file' });\n  const url = `/uploads/${req.file.filename}`;\n  res.json({ photoUrl: url });\n});\n\n// Serve uploaded files\napp.use('/uploads', express.static('./uploads'));"
                },
                new Lesson {
                    Title = "API Security Best Practices",
                    Category = "Node.js",
                    Duration = "24 min",
                    OrderIndex = 43,
                    Content = "Security is not optional. A single vulnerability can compromise your entire application and your users' data.\nRate limiting prevents brute force attacks and API abuse. Input validation and sanitization prevent injection attacks.\nHelmet sets secure HTTP headers. CORS controls which origins can access your API.\nNever store plain text passwords — always use bcrypt. Never log sensitive data like passwords or tokens.",
                    CodeExample = "import helmet from 'helmet';\nimport rateLimit from 'express-rate-limit';\nimport { body, validationResult } from 'express-validator';\n\n// Security headers\napp.use(helmet());\n\n// Rate limiting\nconst limiter = rateLimit({\n  windowMs: 15 * 60 * 1000, // 15 minutes\n  max: 100,                  // max 100 requests\n  message: 'Too many requests, try again later'\n});\napp.use('/api/', limiter);\n\n// Strict auth rate limit\nconst authLimiter = rateLimit({ windowMs: 60 * 1000, max: 5 });\napp.use('/api/auth', authLimiter);\n\n// Input validation\napp.post('/auth/register', [\n  body('email').isEmail().normalizeEmail(),\n  body('password').isLength({ min: 8 }),\n  body('name').trim().notEmpty().escape(),\n], (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty())\n    return res.status(400).json({ errors: errors.array() });\n  // proceed...\n});\n\n// CORS\napp.use(cors({\n  origin: ['https://yourapp.com'],\n  methods: ['GET', 'POST', 'PUT', 'DELETE'],\n  allowedHeaders: ['Content-Type', 'Authorization']\n}));"
                },
                new Lesson {
                    Title = "Deployment & Environment Variables",
                    Category = "Node.js",
                    Duration = "22 min",
                    OrderIndex = 44,
                    Content = "Deployment is how you make your app available to the world. Understanding environments — development, staging, production — is essential.\nEnvironment variables store configuration that changes between environments: database URLs, API keys, secrets. Never hardcode these.\nUse .env files locally with dotenv. On servers, set environment variables through the hosting platform's dashboard.\nPopular hosting platforms: Railway, Render, Fly.io (Node.js), Vercel (Next.js/static), Netlify (static).",
                    CodeExample = "// .env file (NEVER commit to git!)\nPORT=3000\nNODE_ENV=development\nDATABASE_URL=mysql://user:pass@localhost:3306/mydb\nJWT_SECRET=your-super-secret-key-min-32-chars\nCLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name\n\n// .gitignore — always add .env\n.env\n.env.local\nnode_modules/\n\n// Load env vars in app\nimport dotenv from 'dotenv';\ndotenv.config();\n\nconst PORT = process.env.PORT || 3000;\nconst DB_URL = process.env.DATABASE_URL;\n\n// package.json scripts\n// \"start\": \"node dist/index.js\"\n// \"dev\": \"nodemon src/index.js\"\n// \"build\": \"tsc\"\n\n// Dockerfile (basic)\n// FROM node:20-alpine\n// WORKDIR /app\n// COPY package*.json ./\n// RUN npm ci --only=production\n// COPY . .\n// EXPOSE 3000\n// CMD [\"node\", \"index.js\"]"
                },
                new Lesson {
                    Title = "WebSockets & Real-Time Features",
                    Category = "Node.js",
                    Duration = "26 min",
                    OrderIndex = 45,
                    Content = "WebSockets provide full-duplex communication between client and server over a persistent connection.\nUnlike HTTP (request-response), WebSockets allow the server to push data to clients at any time — perfect for chat, notifications, live updates, and collaborative features.\nSocket.IO is the most popular WebSocket library for Node.js — it adds rooms, namespaces, and automatic reconnection.\nFor simpler cases, Server-Sent Events (SSE) let the server push data to the client over a regular HTTP connection.",
                    CodeExample = "// Server (socket.io)\nimport { createServer } from 'http';\nimport { Server } from 'socket.io';\nimport express from 'express';\n\nconst app = express();\nconst httpServer = createServer(app);\nconst io = new Server(httpServer, {\n  cors: { origin: 'http://localhost:3000' }\n});\n\nio.on('connection', (socket) => {\n  console.log('User connected:', socket.id);\n\n  socket.on('join-room', (roomId) => {\n    socket.join(roomId);\n    socket.to(roomId).emit('user-joined', socket.id);\n  });\n\n  socket.on('send-message', ({ roomId, message }) => {\n    io.to(roomId).emit('new-message', { message, from: socket.id });\n  });\n\n  socket.on('disconnect', () => console.log('User left'));\n});\n\nhttpServer.listen(3000);\n\n// Client (React)\nimport { io } from 'socket.io-client';\nconst socket = io('http://localhost:3000');\nsocket.emit('join-room', 'room-123');\nsocket.on('new-message', ({ message }) => setMessages(m => [...m, message]));"
                },

                // ── COURSE 5: C# & ASP.NET Core ─────────────────────────
                new Lesson {
                    Title = "C# Fundamentals",
                    Category = "C# & ASP.NET",
                    Duration = "28 min",
                    OrderIndex = 46,
                    Content = "C# is a modern, statically-typed, object-oriented language developed by Microsoft. It runs on the .NET platform.\nC# is strongly typed — every variable has a declared type that is checked at compile time, catching many bugs before runtime.\nNullable reference types (enabled by default in .NET 6+) help you avoid the dreaded NullReferenceException.\nC# supports functional programming features: LINQ, lambda expressions, pattern matching, and records.",
                    CodeExample = "// Variables and types\nstring name = \"Alice\";\nint age = 25;\ndouble score = 98.5;\nbool isActive = true;\n\n// Var — type inferred by compiler\nvar lessons = new List<string>();\n\n// Nullable types\nstring? nickname = null;  // can be null\nint? optionalAge = null;\n\n// Null-safe access\nstring upper = nickname?.ToUpper() ?? \"UNKNOWN\";\n\n// String interpolation\nConsole.WriteLine($\"Hello, {name}! Age: {age}\");\n\n// Records — immutable data classes\npublic record Point(double X, double Y);\nvar p = new Point(1.0, 2.0);\nvar moved = p with { X = 5.0 }; // non-destructive mutation\n\n// Pattern matching\nobject obj = 42;\nif (obj is int number && number > 0)\n    Console.WriteLine($\"Positive number: {number}\");\n\n// Switch expression\nstring grade = score switch {\n    >= 90 => \"A\",\n    >= 80 => \"B\",\n    >= 70 => \"C\",\n    _     => \"F\"\n};"
                },
                new Lesson {
                    Title = "Object Oriented Programming in C#",
                    Category = "C# & ASP.NET",
                    Duration = "30 min",
                    OrderIndex = 47,
                    Content = "C# is built around OOP. The four pillars are: Encapsulation, Inheritance, Polymorphism, and Abstraction.\nEncapsulation bundles data and behavior together and controls access with private, protected, public, and internal modifiers.\nInheritance allows a class to reuse and extend the behavior of another class.\nPolymorphism lets you treat derived classes as their base type — enabling flexible, extensible code.",
                    CodeExample = "// Encapsulation\npublic class BankAccount\n{\n    private decimal _balance;\n\n    public string Owner { get; }\n    public decimal Balance => _balance; // read-only\n\n    public BankAccount(string owner, decimal initial)\n    {\n        Owner = owner;\n        _balance = initial;\n    }\n\n    public void Deposit(decimal amount)\n    {\n        if (amount <= 0) throw new ArgumentException(\"Must be positive\");\n        _balance += amount;\n    }\n}\n\n// Inheritance & Polymorphism\npublic abstract class Shape\n{\n    public abstract double Area();\n    public string Describe() => $\"{GetType().Name}: area = {Area():F2}\";\n}\n\npublic class Circle : Shape\n{\n    public double Radius { get; }\n    public Circle(double r) => Radius = r;\n    public override double Area() => Math.PI * Radius * Radius;\n}\n\npublic class Rectangle : Shape\n{\n    public double Width { get; }\n    public double Height { get; }\n    public Rectangle(double w, double h) { Width = w; Height = h; }\n    public override double Area() => Width * Height;\n}"
                },
                new Lesson {
                    Title = "LINQ & Collections",
                    Category = "C# & ASP.NET",
                    Duration = "26 min",
                    OrderIndex = 48,
                    Content = "LINQ (Language Integrated Query) lets you query collections, databases, XML, and more using a unified syntax.\nLINQ methods like Where, Select, OrderBy, GroupBy, FirstOrDefault, and ToList are chainable and composable.\nDeferred execution means LINQ queries are not run until you iterate over them — this is important for performance.\nUse List<T> for dynamic collections, Dictionary<K,V> for key-value lookups, and HashSet<T> for unique values.",
                    CodeExample = "var students = new List<Student>\n{\n    new Student { Name = \"Alice\", Score = 92, Grade = \"A\" },\n    new Student { Name = \"Bob\",   Score = 74, Grade = \"B\" },\n    new Student { Name = \"Carol\", Score = 88, Grade = \"A\" },\n};\n\n// Where — filter\nvar passing = students.Where(s => s.Score >= 80).ToList();\n\n// Select — transform\nvar names = students.Select(s => s.Name).ToList();\n\n// OrderBy\nvar sorted = students.OrderByDescending(s => s.Score).ToList();\n\n// FirstOrDefault\nvar top = students.FirstOrDefault(s => s.Score > 90);\n\n// GroupBy\nvar byGrade = students.GroupBy(s => s.Grade)\n    .Select(g => new { Grade = g.Key, Count = g.Count() });\n\n// Average\ndouble avg = students.Average(s => s.Score);\n\n// Any / All\nbool hasA = students.Any(s => s.Grade == \"A\");\nbool allPassed = students.All(s => s.Score >= 60);\n\n// LINQ query syntax (alternative)\nvar query = from s in students\n            where s.Score > 80\n            orderby s.Score descending\n            select s.Name;"
                },
                new Lesson {
                    Title = "ASP.NET Core Setup & Architecture",
                    Category = "C# & ASP.NET",
                    Duration = "24 min",
                    OrderIndex = 49,
                    Content = "ASP.NET Core is a cross-platform, high-performance framework for building web APIs and web apps.\nThe Minimal APIs model (introduced in .NET 6) lets you define routes with very little ceremony.\nProgram.cs is the entry point — it configures services (dependency injection container) and the middleware pipeline.\nThe middleware pipeline processes requests in order. Each middleware can short-circuit the pipeline or pass to the next.",
                    CodeExample = "// Program.cs — Minimal API\nvar builder = WebApplication.CreateBuilder(args);\n\n// Register services\nbuilder.Services.AddDbContext<AppDbContext>(opt =>\n    opt.UseMySql(builder.Configuration.GetConnectionString(\"Default\"),\n    ServerVersion.AutoDetect(builder.Configuration.GetConnectionString(\"Default\"))));\n\nbuilder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)\n    .AddJwtBearer(/* options */);\n\nbuilder.Services.AddAuthorization();\nbuilder.Services.AddControllers();\nbuilder.Services.AddEndpointsApiExplorer();\nbuilder.Services.AddSwaggerGen();\nbuilder.Services.AddCors(opt => opt.AddDefaultPolicy(\n    p => p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));\n\nvar app = builder.Build();\n\n// Middleware pipeline — ORDER MATTERS\napp.UseCors();\napp.UseAuthentication();\napp.UseAuthorization();\nif (app.Environment.IsDevelopment()) app.UseSwagger();\napp.MapControllers();\n\napp.Run();"
                },
                new Lesson {
                    Title = "Controllers & Routing in ASP.NET",
                    Category = "C# & ASP.NET",
                    Duration = "26 min",
                    OrderIndex = 50,
                    Content = "Controllers group related endpoints. The [ApiController] attribute adds automatic model validation, binding, and error responses.\nAction methods return IActionResult or ActionResult<T>. Use Ok(), Created(), NotFound(), BadRequest(), etc.\nModel binding automatically maps request data (route params, query strings, JSON body) to action parameters.\nDTOs (Data Transfer Objects) separate your API contract from your database models — always use them.",
                    CodeExample = "[ApiController]\n[Route(\"api/[controller]\")]\npublic class LessonsController : ControllerBase\n{\n    private readonly AppDbContext _db;\n\n    public LessonsController(AppDbContext db) => _db = db;\n\n    // GET api/lessons\n    [HttpGet]\n    public async Task<ActionResult<IEnumerable<LessonDto>>> GetAll(\n        [FromQuery] string? category,\n        [FromQuery] int page = 1)\n    {\n        var query = _db.Lessons.AsQueryable();\n        if (category != null) query = query.Where(l => l.Category == category);\n        var lessons = await query\n            .OrderBy(l => l.OrderIndex)\n            .Skip((page - 1) * 10).Take(10)\n            .Select(l => new LessonDto { Id = l.Id, Title = l.Title })\n            .ToListAsync();\n        return Ok(lessons);\n    }\n\n    // GET api/lessons/5\n    [HttpGet(\"{id}\")]\n    public async Task<ActionResult<Lesson>> GetOne(int id)\n    {\n        var lesson = await _db.Lessons.FindAsync(id);\n        if (lesson is null) return NotFound();\n        return Ok(lesson);\n    }\n\n    // POST api/lessons\n    [HttpPost]\n    [Authorize(Roles = \"Admin\")]\n    public async Task<ActionResult<Lesson>> Create([FromBody] CreateLessonDto dto)\n    {\n        var lesson = new Lesson { Title = dto.Title, Content = dto.Content };\n        _db.Lessons.Add(lesson);\n        await _db.SaveChangesAsync();\n        return CreatedAtAction(nameof(GetOne), new { id = lesson.Id }, lesson);\n    }\n}"
                },
                new Lesson {
                    Title = "Entity Framework Core",
                    Category = "C# & ASP.NET",
                    Duration = "28 min",
                    OrderIndex = 51,
                    Content = "Entity Framework Core is an ORM (Object-Relational Mapper) that lets you work with databases using C# objects instead of raw SQL.\nDefine your tables as C# classes (entities) and configure them in DbContext. EF Core generates the SQL for you.\nMigrations track schema changes over time — like version control for your database.\nUse AsNoTracking() for read-only queries for better performance. Use Include() to eagerly load related entities.",
                    CodeExample = "// Entity\npublic class Lesson\n{\n    public int Id { get; set; }\n    public string Title { get; set; } = string.Empty;\n    public string Content { get; set; } = string.Empty;\n    public ICollection<Comment> Comments { get; set; } = new List<Comment>();\n}\n\n// DbContext\npublic class AppDbContext : DbContext\n{\n    public AppDbContext(DbContextOptions<AppDbContext> opts) : base(opts) { }\n    public DbSet<Lesson> Lessons { get; set; }\n    public DbSet<Comment> Comments { get; set; }\n\n    protected override void OnModelCreating(ModelBuilder mb)\n    {\n        mb.Entity<Lesson>().HasIndex(l => l.Title);\n    }\n}\n\n// Queries\nvar lessons = await _db.Lessons\n    .Where(l => l.Category == \"React\")\n    .OrderBy(l => l.OrderIndex)\n    .AsNoTracking()   // faster for reads\n    .ToListAsync();\n\nvar lesson = await _db.Lessons\n    .Include(l => l.Comments)\n    .ThenInclude(c => c.User)\n    .FirstOrDefaultAsync(l => l.Id == id);\n\n// Migrations\n// dotnet ef migrations add AddLesson\n// dotnet ef database update"
                },
                new Lesson {
                    Title = "Authentication & Authorization in ASP.NET",
                    Category = "C# & ASP.NET",
                    Duration = "30 min",
                    OrderIndex = 52,
                    Content = "ASP.NET Core has a built-in, extensible authentication and authorization system.\nJWT Bearer authentication validates tokens on every request. The [Authorize] attribute protects endpoints.\nClaims are key-value pairs inside a JWT that describe the user — like their ID, email, and roles.\nPolicies allow fine-grained authorization rules beyond simple role checks.",
                    CodeExample = "// JWT setup in Program.cs\nbuilder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)\n.AddJwtBearer(options => {\n    options.TokenValidationParameters = new TokenValidationParameters {\n        ValidateIssuerSigningKey = true,\n        IssuerSigningKey = new SymmetricSecurityKey(\n            Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Secret\"]!)),\n        ValidateIssuer = false,\n        ValidateAudience = false,\n        ClockSkew = TimeSpan.Zero\n    };\n});\n\n// Generate token\npublic string GenerateToken(User user)\n{\n    var claims = new[] {\n        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),\n        new Claim(ClaimTypes.Email, user.Email),\n        new Claim(ClaimTypes.Role, user.IsAdmin ? \"Admin\" : \"User\")\n    };\n    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_secret));\n    var token = new JwtSecurityToken(\n        claims: claims,\n        expires: DateTime.UtcNow.AddDays(7),\n        signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256));\n    return new JwtSecurityTokenHandler().WriteToken(token);\n}\n\n// Use in controller\nprivate int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);\n\n[HttpGet(\"me\")]\n[Authorize]\npublic async Task<IActionResult> GetMe() {\n    var user = await _db.Users.FindAsync(UserId);\n    return Ok(user);\n}"
                },
                new Lesson {
                    Title = "Middleware & Dependency Injection",
                    Category = "C# & ASP.NET",
                    Duration = "24 min",
                    OrderIndex = 53,
                    Content = "Middleware are functions that process HTTP requests before they reach your controllers. They form a pipeline.\nDependency Injection (DI) is a design pattern where objects receive their dependencies from outside rather than creating them.\nASP.NET Core has a built-in DI container. Register services as Singleton (one instance), Scoped (one per request), or Transient (new every time).\nCustom middleware is useful for: logging, request timing, global error handling, and feature flags.",
                    CodeExample = "// Custom middleware\npublic class RequestTimingMiddleware\n{\n    private readonly RequestDelegate _next;\n    private readonly ILogger<RequestTimingMiddleware> _logger;\n\n    public RequestTimingMiddleware(RequestDelegate next, ILogger<RequestTimingMiddleware> logger)\n    {\n        _next = next;\n        _logger = logger;\n    }\n\n    public async Task InvokeAsync(HttpContext context)\n    {\n        var sw = Stopwatch.StartNew();\n        await _next(context);  // call next middleware\n        sw.Stop();\n        _logger.LogInformation(\"{Method} {Path} — {Ms}ms\",\n            context.Request.Method,\n            context.Request.Path,\n            sw.ElapsedMilliseconds);\n    }\n}\n\n// Register in Program.cs\napp.UseMiddleware<RequestTimingMiddleware>();\n\n// Dependency Injection\nbuilder.Services.AddSingleton<IEmailService, SmtpEmailService>();\nbuilder.Services.AddScoped<IUserService, UserService>();\nbuilder.Services.AddTransient<IPasswordHasher, BcryptPasswordHasher>();\n\n// Inject into controller\npublic class AuthController : ControllerBase\n{\n    public AuthController(IUserService users, IEmailService email)\n    {\n        _users = users;\n        _email = email;\n    }\n}"
                },
                new Lesson {
                    Title = "Unit Testing in C#",
                    Category = "C# & ASP.NET",
                    Duration = "26 min",
                    OrderIndex = 54,
                    Content = "Unit testing verifies that individual pieces of code work correctly in isolation.\nxUnit is the most popular testing framework for .NET. Moq is used to create mock objects for dependencies.\nTest the behavior, not the implementation. Name tests descriptively: MethodName_Condition_ExpectedResult.\nAAA pattern: Arrange (set up), Act (execute), Assert (verify). Keep tests fast, isolated, and repeatable.",
                    CodeExample = "// Service to test\npublic class LessonService\n{\n    private readonly AppDbContext _db;\n    public LessonService(AppDbContext db) => _db = db;\n\n    public async Task<Lesson?> GetByIdAsync(int id)\n        => await _db.Lessons.FindAsync(id);\n\n    public async Task<bool> CompleteLessonAsync(int userId, int lessonId)\n    {\n        var progress = await _db.Progress\n            .FirstOrDefaultAsync(p => p.UserId == userId && p.LessonId == lessonId);\n        if (progress is null) return false;\n        progress.IsCompleted = true;\n        await _db.SaveChangesAsync();\n        return true;\n    }\n}\n\n// xUnit test\npublic class LessonServiceTests\n{\n    [Fact]\n    public async Task GetByIdAsync_ExistingId_ReturnsLesson()\n    {\n        // Arrange\n        var options = new DbContextOptionsBuilder<AppDbContext>()\n            .UseInMemoryDatabase(\"TestDb\").Options;\n        using var db = new AppDbContext(options);\n        db.Lessons.Add(new Lesson { Id = 1, Title = \"Test\" });\n        await db.SaveChangesAsync();\n        var service = new LessonService(db);\n\n        // Act\n        var result = await service.GetByIdAsync(1);\n\n        // Assert\n        Assert.NotNull(result);\n        Assert.Equal(\"Test\", result.Title);\n    }\n\n    [Fact]\n    public async Task GetByIdAsync_MissingId_ReturnsNull()\n    {\n        var options = new DbContextOptionsBuilder<AppDbContext>()\n            .UseInMemoryDatabase(\"TestDb2\").Options;\n        using var db = new AppDbContext(options);\n        var service = new LessonService(db);\n\n        var result = await service.GetByIdAsync(999);\n\n        Assert.Null(result);\n    }\n}"
                },
                new Lesson {
                    Title = "Deploying ASP.NET Core Applications",
                    Category = "C# & ASP.NET",
                    Duration = "24 min",
                    OrderIndex = 55,
                    Content = "Deploying your ASP.NET Core app makes it available to the world. You can deploy to Windows, Linux, Docker, or cloud platforms.\nPublish your app with dotnet publish to create an optimized build. Use environment variables for all configuration in production.\nDocker containerizes your app with all its dependencies — making deployment consistent across any environment.\nAzure App Service, AWS Elastic Beanstalk, and Railway are popular hosting options for ASP.NET Core.",
                    CodeExample = "// Publish for production\n// dotnet publish -c Release -o ./publish\n\n// appsettings.Production.json\n// Never commit secrets — use environment variables\n{\n  \"ConnectionStrings\": {\n    \"Default\": \"\"  // set via env var\n  },\n  \"Jwt\": {\n    \"Secret\": \"\"   // set via env var\n  }\n}\n\n// Dockerfile\n// FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base\n// WORKDIR /app\n// EXPOSE 80\n//\n// FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build\n// WORKDIR /src\n// COPY [\"DevLearn.csproj\", \".\"]\n// RUN dotnet restore\n// COPY . .\n// RUN dotnet build -c Release -o /app/build\n//\n// FROM build AS publish\n// RUN dotnet publish -c Release -o /app/publish\n//\n// FROM base AS final\n// WORKDIR /app\n// COPY --from=publish /app/publish .\n// ENTRYPOINT [\"dotnet\", \"DevLearn.dll\"]\n\n// Health check endpoint\napp.MapGet(\"/health\", () => Results.Ok(new {\n    status = \"healthy\",\n    timestamp = DateTime.UtcNow\n}));"
                },

                // ── BONUS: Software Engineering Practices ───────────────
                new Lesson {
                    Title = "Git & Version Control",
                    Category = "Best Practices",
                    Duration = "24 min",
                    OrderIndex = 56,
                    Content = "Git is the world's most used version control system. It tracks changes to your code over time and enables collaboration.\nCommit messages should be clear and descriptive. Use the imperative mood: 'Add login feature' not 'Added login'.\nBranching strategies like Git Flow or GitHub Flow keep your main branch stable while features are developed.\nPull requests are the standard way to propose and review code changes before merging.",
                    CodeExample = "# Initialize a repo\ngit init\ngit remote add origin https://github.com/user/repo.git\n\n# Daily workflow\ngit status                    # see what changed\ngit add .                     # stage all changes\ngit add src/components/Nav.jsx # stage specific file\ngit commit -m \"Add responsive navbar with dark mode toggle\"\ngit push origin main\n\n# Branching\ngit checkout -b feature/user-auth  # create & switch\ngit checkout main                  # switch back\ngit merge feature/user-auth        # merge in\ngit branch -d feature/user-auth    # delete branch\n\n# Undo mistakes\ngit restore src/App.jsx     # discard file changes\ngit reset HEAD~1            # undo last commit (keep changes)\ngit revert abc1234          # safe undo of a commit\n\n# .gitignore\nnode_modules/\ndist/\n.env\n*.log\n.DS_Store"
                },
                new Lesson {
                    Title = "Clean Code & Code Review",
                    Category = "Best Practices",
                    Duration = "22 min",
                    OrderIndex = 57,
                    Content = "Clean code is readable, maintainable, and easy to understand — even months after you wrote it.\nName variables and functions clearly. A function should do one thing. Functions should be short — ideally under 20 lines.\nDRY (Don't Repeat Yourself) — extract repeated logic into functions or components. WET code (Write Everything Twice) is a maintenance nightmare.\nCode reviews catch bugs, spread knowledge, and enforce standards. Review for correctness, clarity, performance, and security.",
                    CodeExample = "// ❌ Bad — unclear names, does too much\nfunction proc(d) {\n  const x = d.filter(i => i.s > 0);\n  x.forEach(i => {\n    i.t = i.p * 1.2;\n    if (i.c === 'VIP') i.t = i.p * 1.0;\n  });\n  return x.sort((a, b) => b.t - a.t);\n}\n\n// ✅ Good — clear names, single responsibility\nconst PRICE_MULTIPLIERS = { standard: 1.2, VIP: 1.0 };\n\nfunction applyPricing(product) {\n  const multiplier = PRICE_MULTIPLIERS[product.customerType] ?? 1.2;\n  return { ...product, totalPrice: product.basePrice * multiplier };\n}\n\nfunction getActiveProductsSortedByPrice(products) {\n  return products\n    .filter(p => p.stock > 0)\n    .map(applyPricing)\n    .sort((a, b) => b.totalPrice - a.totalPrice);\n}\n\n// SOLID principles\n// S — Single Responsibility\n// O — Open/Closed\n// L — Liskov Substitution\n// I — Interface Segregation\n// D — Dependency Inversion"
                },
                new Lesson {
                    Title = "System Design Fundamentals",
                    Category = "Best Practices",
                    Duration = "30 min",
                    OrderIndex = 58,
                    Content = "System design is about making architectural decisions for large-scale applications. It is a core skill for senior engineers.\nScalability means handling more load — horizontally (more servers) or vertically (bigger servers).\nCaching reduces database load by storing frequently accessed data in memory. CDNs cache static assets close to users.\nLoad balancers distribute traffic across multiple servers. Databases can be scaled with read replicas and sharding.",
                    CodeExample = "// Caching example — in-memory cache\nconst cache = new Map();\n\nasync function getLesson(id) {\n  const key = `lesson:${id}`;\n\n  // Check cache first\n  if (cache.has(key)) {\n    console.log('Cache hit');\n    return cache.get(key);\n  }\n\n  // Cache miss — fetch from DB\n  const lesson = await db.lessons.findById(id);\n  cache.set(key, lesson);\n\n  // Auto-expire after 5 minutes\n  setTimeout(() => cache.delete(key), 5 * 60 * 1000);\n\n  return lesson;\n}\n\n// Pagination — never return all records\nGET /api/lessons?page=1&limit=20\n\n// Response structure\n{\n  \"data\": [...],\n  \"pagination\": {\n    \"page\": 1,\n    \"limit\": 20,\n    \"total\": 142,\n    \"totalPages\": 8,\n    \"hasNext\": true,\n    \"hasPrev\": false\n  }\n}\n\n// Database indexing strategy\n// Index columns used in WHERE, ORDER BY, JOIN\n// Don't over-index — each index slows down writes"
                },
                new Lesson {
                    Title = "TypeScript Fundamentals",
                    Category = "Best Practices",
                    Duration = "28 min",
                    OrderIndex = 59,
                    Content = "TypeScript is JavaScript with static types. It catches errors at compile time that would only appear at runtime in plain JavaScript.\nTypeScript compiles to plain JavaScript — it works anywhere JavaScript works.\nInterfaces define the shape of objects. Generics create reusable typed components. Union types allow multiple possible types.\nAll major frameworks (React, Next.js, Angular, Vue) have excellent TypeScript support. Learning TypeScript is essential for professional development.",
                    CodeExample = "// Basic types\nconst name: string = 'Alice';\nconst age: number = 25;\nconst active: boolean = true;\nconst ids: number[] = [1, 2, 3];\n\n// Interface\ninterface User {\n  id: number;\n  name: string;\n  email: string;\n  role?: 'admin' | 'user';  // optional, union type\n}\n\n// Function with types\nfunction greet(user: User): string {\n  return `Hello, ${user.name}!`;\n}\n\n// Generic function\nfunction first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}\n\nconst num = first([1, 2, 3]);    // type: number | undefined\nconst str = first(['a', 'b']);   // type: string | undefined\n\n// React with TypeScript\ninterface ButtonProps {\n  label: string;\n  onClick: () => void;\n  variant?: 'primary' | 'outline';\n  disabled?: boolean;\n}\n\nconst Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'primary', disabled = false }) => (\n  <button onClick={onClick} disabled={disabled} className={`btn btn-${variant}`}>\n    {label}\n  </button>\n);"
                },
                new Lesson {
                    Title = "Building & Deploying Your First Full-Stack App",
                    Category = "Best Practices",
                    Duration = "30 min",
                    OrderIndex = 60,
                    Content = "Bringing everything together — you now have the skills to build and deploy a complete full-stack application.\nA full-stack app has: a frontend (React), a backend API (Node.js or ASP.NET Core), a database (MySQL or MongoDB), and authentication (JWT).\nThe development workflow: code locally, push to GitHub, CI/CD automatically tests and deploys your app.\nContinuous learning is key — technology evolves fast. Follow official docs, build projects, contribute to open source, and never stop coding.",
                    CodeExample = "// Complete full-stack architecture\n\n// 1. Frontend (React + Vite)\n// src/\n//   components/    — reusable UI\n//   pages/         — route-level components\n//   hooks/         — custom hooks\n//   services/      — API calls\n//   context/       — global state\n\n// 2. Backend (ASP.NET Core)\n// Controllers/    — HTTP endpoints\n// Models/         — database entities\n// DTOs/           — request/response shapes\n// Services/       — business logic\n// Data/           — DbContext\n\n// 3. Database (MySQL)\n// users, lessons, progress, quizzes, certificates\n\n// 4. Deployment checklist\n// ✅ Environment variables set\n// ✅ HTTPS enabled\n// ✅ CORS configured correctly\n// ✅ Rate limiting on auth routes\n// ✅ Database backed up\n// ✅ Error logging (Sentry/Application Insights)\n// ✅ Health check endpoint /health\n// ✅ CI/CD pipeline set up\n\n// 5. What to build next\n// - Add real-time features with WebSockets\n// - Implement a payment system (Stripe)\n// - Add email notifications\n// - Build a mobile app with React Native\nconsole.log('You are now a full-stack developer! 🚀');"
                },
            };

            db.Lessons.AddRange(lessons);
            await db.SaveChangesAsync();
        }
    }
}
-- ============================================================
-- DevLearn Database Setup Script
-- Run this in SQL Server Management Studio (SSMS)
-- OR let EF Core migrations handle it automatically on startup
-- ============================================================

CREATE DATABASE DevLearnDB;
GO

USE DevLearnDB;
GO

-- ── Users ────────────────────────────────────────────────────
CREATE TABLE Users (
    Id           INT          PRIMARY KEY IDENTITY(1,1),
    FullName     NVARCHAR(100) NOT NULL,
    Email        NVARCHAR(255) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(500) NOT NULL,
    CreatedAt    DATETIME2    NOT NULL DEFAULT GETUTCDATE(),
    LastLoginAt  DATETIME2    NULL
);

-- ── Lessons ──────────────────────────────────────────────────
CREATE TABLE Lessons (
    Id          INT           PRIMARY KEY IDENTITY(1,1),
    Title       NVARCHAR(200) NOT NULL,
    Content     NVARCHAR(MAX) NOT NULL,
    Category    NVARCHAR(50)  NOT NULL,
    OrderIndex  INT           NOT NULL,
    Duration    NVARCHAR(10)  NOT NULL DEFAULT '',
    CodeExample NVARCHAR(MAX) NULL,
    CreatedAt   DATETIME2     NOT NULL DEFAULT GETUTCDATE()
);

-- ── Quizzes ──────────────────────────────────────────────────
CREATE TABLE Quizzes (
    Id            INT           PRIMARY KEY IDENTITY(1,1),
    LessonId      INT           NOT NULL REFERENCES Lessons(Id) ON DELETE CASCADE,
    Question      NVARCHAR(500) NOT NULL,
    OptionA       NVARCHAR(200) NOT NULL,
    OptionB       NVARCHAR(200) NOT NULL,
    OptionC       NVARCHAR(200) NOT NULL,
    OptionD       NVARCHAR(200) NOT NULL,
    CorrectAnswer INT           NOT NULL,   -- 0=A 1=B 2=C 3=D
    Explanation   NVARCHAR(500) NOT NULL DEFAULT ''
);

-- ── Progress ─────────────────────────────────────────────────
CREATE TABLE Progress (
    Id          INT       PRIMARY KEY IDENTITY(1,1),
    UserId      INT       NOT NULL REFERENCES Users(Id)   ON DELETE CASCADE,
    LessonId    INT       NOT NULL REFERENCES Lessons(Id) ON DELETE CASCADE,
    IsCompleted BIT       NOT NULL DEFAULT 0,
    StartedAt   DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CompletedAt DATETIME2 NULL,
    CONSTRAINT UQ_UserLesson UNIQUE (UserId, LessonId)
);

-- ── QuizResults ──────────────────────────────────────────────
CREATE TABLE QuizResults (
    Id             INT       PRIMARY KEY IDENTITY(1,1),
    UserId         INT       NOT NULL REFERENCES Users(Id)   ON DELETE CASCADE,
    QuizId         INT       NOT NULL REFERENCES Quizzes(Id) ON DELETE CASCADE,
    Score          INT       NOT NULL,
    TotalQuestions INT       NOT NULL,
    Percentage     INT       NOT NULL,
    Passed         BIT       NOT NULL,
    TakenAt        DATETIME2 NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ── Seed Lessons ─────────────────────────────────────────────
INSERT INTO Lessons (Title, Content, Category, OrderIndex, Duration, CodeExample) VALUES
('Introduction to Components',
 'Components are the building blocks of any React application. A component is a reusable piece of UI.',
 'Basics', 1, '15 min',
 'function Welcome({ name }) { return <h1>Hello, {name}!</h1>; }'),

('Understanding State',
 'State is data that changes over time. When state changes React re-renders the component automatically.',
 'Basics', 2, '20 min',
 'const [count, setCount] = useState(0);'),

('Working with Props',
 'Props allow you to pass data from a parent component to a child component. They are read-only.',
 'Basics', 3, '18 min',
 'function Card({ title }) { return <div>{title}</div>; }'),

('Event Handling',
 'React events use camelCase (onClick, onChange). Pass a function reference, not a call.',
 'Intermediate', 4, '22 min',
 'const handleClick = () => alert("clicked!"); <button onClick={handleClick}>Click</button>'),

('React Hooks Deep Dive',
 'useEffect runs side effects. useRef persists values. useContext shares data without prop drilling.',
 'Intermediate', 5, '30 min',
 'useEffect(() => { fetch("/api/data").then(...) }, []);'),

('Styling Components',
 'Plain CSS: import .css files. Inline styles: style={{ color: "red" }}. CSS Modules: scoped classes.',
 'Basics', 6, '15 min',
 'import "./styles.css"; <div className="card">...</div>'),

('React Router & Navigation',
 'React Router enables client-side navigation without page reloads using BrowserRouter, Routes, Route and Link.',
 'Intermediate', 7, '25 min',
 '<Route path="/about" element={<About />} />'),

('Forms & Validation',
 'Controlled components: bind input value to state. Always call e.preventDefault() on form submit.',
 'Advanced', 8, '28 min',
 'const [email, setEmail] = useState(""); <input value={email} onChange={e => setEmail(e.target.value)} />');
GO

-- ── Seed Quizzes ─────────────────────────────────────────────
INSERT INTO Quizzes (LessonId, Question, OptionA, OptionB, OptionC, OptionD, CorrectAnswer, Explanation) VALUES
-- Lesson 1
(1,'What are components in React?','Database tables','Reusable UI building blocks','CSS stylesheets','Server endpoints',1,'Components are reusable pieces of UI containing HTML, CSS, and JS logic.'),
(1,'Which type is recommended in modern React?','Class Components','Function Components','jQuery Components','HTML Components',1,'Function components support hooks and are the modern standard.'),
(1,'What does JSX stand for?','JavaScript XML','Java Server Extension','JSON Extra','JavaScript Extension',0,'JSX = JavaScript XML — HTML-like syntax inside JavaScript.'),
(1,'How do you render a component called Header?','header()','<Header />','new Header()','render.Header()',1,'React components are rendered using JSX tags.'),

-- Lesson 2
(2,'What hook adds state to a function component?','useRef','useEffect','useState','useContext',2,'useState is the primary state hook for function components.'),
(2,'What happens when state changes?','Nothing','Page reloads','Component re-renders','Server restarts',2,'React automatically re-renders the component.'),
(2,'Correct way to update state?','state = newValue','this.state = newValue','setState(newValue)','state.update(newValue)',2,'Always use the setter function returned by useState.'),
(2,'Initial value of useState(0)?','null','undefined','0','false',2,'The argument to useState is the initial value.'),

-- Lesson 3
(3,'What are props?','Internal state','Data passed from parent to child','CSS properties','API endpoints',1,'Props pass data from parent to child components.'),
(3,'Can a child modify its props?','Yes always','No, props are read-only','Only with setState','Only in classes',1,'Props are always read-only.'),
(3,'How to access prop "title"?','this.props.title','props.title or { title }','getProps("title")','state.title',1,'Destructure from the first argument of the function component.'),

-- Lesson 4
(4,'How are React events named?','lowercase (onclick)','camelCase (onClick)','UPPERCASE (ONCLICK)','snake_case (on_click)',1,'React uses camelCase event names.'),
(4,'How to prevent form page reload?','return false','e.preventDefault()','e.stopReload()','form.cancel()',1,'Call e.preventDefault() in the submit handler.'),
(4,'What do you pass to onClick?','A string','A function reference','An HTML attribute','A CSS class',1,'Pass a function reference, not a call.'),

-- Lesson 5
(5,'When does useEffect run?','After the component renders','Before render','Only on mount','Only on unmount',0,'useEffect runs after render.'),
(5,'Empty dependency array [] means?','Run on every render','Never run','Run once on mount','Run on unmount',2,'[] = run once after the initial mount.'),

-- Lesson 6
(6,'How to apply a CSS class in JSX?','className="myClass"','class="myClass"','cssClass="myClass"','style="myClass"',0,'Use className (not class) in JSX.'),

-- Lesson 7
(7,'Component for internal navigation?','<a href>','<Link to>','<nav>','<redirect>',1,'<Link> enables client-side routing.'),

-- Lesson 8
(8,'What is a controlled component?','Form element whose value is controlled by React state','Component without props','Read-only component','Component with no children',0,'Controlled components bind input value to React state.');
GO

PRINT 'DevLearnDB created and seeded successfully!';

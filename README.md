<div align="center">

# 🎓 CampusConnect — React Academic Portal

**A modern, responsive student academic dashboard built with React.js, Vite, React Router DOM, Context API, `localStorage`, and the Open Library Public API.**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Open Library API](https://img.shields.io/badge/Open_Library-API-6C5CE7?style=for-the-badge)](https://openlibrary.org/developers/api)
[![Vercel Live](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://mohsincampusconnect.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-mohsincampusconnect-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Mohsin-FIdai/mohsincampusconnect)

[Live Demo (Vercel)](https://mohsincampusconnect.vercel.app/) · [GitHub Repository](https://github.com/Mohsin-FIdai/mohsincampusconnect) · [Features](#-features--live-screenshots) · [Architecture](#-architecture) · [JS & React Concepts](#-javascript--react-concepts) · [Quick Start](#-installation--running-locally) · [Word Report](./CampusConnect_Project_Report.docx)

</div>

---

## 📌 Project Overview

**CampusConnect** is a frontend academic information portal created for a BS Computer Science frontend web development assignment. Inspired by modern university student portals, it brings together semester course tracking, assignment deadline management, monthly study scheduling, and live textbook discovery in one cohesive, distraction-free workspace.

Instead of relying on a backend server or external database, CampusConnect manages all application state on the client side using the **React Context API** and persists every change automatically in **`window.localStorage`**. On first launch, the portal seeds realistic sample data for a Computer Science student; any courses, assignments, study sessions, to-dos, or saved books you add or modify are immediately reflected across the dashboard and preserved across browser refreshes.

### Design & Engineering Highlights
- **5 Complete Pages + 404 Fallback**: Dashboard (`/`), Courses (`/courses`), Assignments (`/assignments`), Study Planner (`/planner`), and Academic Resources (`/resources`), with a Vercel SPA rewrite (`vercel.json`) so direct route refreshes always resolve cleanly.
- **State-Driven Analytics**: Dashboard KPIs, overdue/today notification alerts in the top navbar, and the circular Sample Academic Score / Sample GPA ring recalculate automatically from live application state.
- **Modern Academic UI & Responsive Layout**: Fixed vertical sidebar with active-route highlighting and a Comfort/Compact view toggle on desktop, adapting smoothly to a compact tablet sidebar and a collapsible drawer on mobile.
- **Live Open Library Integration**: Searches real books via `fetch()` + `useEffect()` with `AbortController` cleanup, loading spinner, error banner, empty state, and missing-cover fallback.

---

## 📸 Features & Live Screenshots

> Click any section below to expand the page screenshot and feature breakdown.

<details open>
<summary><strong>1. Dashboard (<code>/</code>) — Academic Overview, Live Stats &amp; Checklist</strong></summary>

- Personalized greeting (`"Welcome back, Mohsin!"`) with current date pill.
- **4 State-Calculated StatCards**: Total Courses, Pending Assignments, Completed Assignments, and Planned Study Hours.
- **Academic Progress Ring**: SVG circular progress indicator clearly labeled as a **Sample Academic Score / Sample GPA**.
- **Interactive Panels**: Today's Study Sessions (toggleable), My Courses progress bars, Upcoming Assignments table, Quick Actions navigation, interactive To-Do List, and Upcoming Deadlines.

![CampusConnect Dashboard](./docs/screenshots/dashboard.png)

</details>

<details>
<summary><strong>2. Courses Management (<code>/courses</code>) — Course Cards, Search &amp; Modal CRUD</strong></summary>

- Preloaded with 5 editable BS CS courses (`CS-101`, `CS-201`, `CS-301`, `CS-401`, `CS-305`).
- Live search by course name, code, or instructor, plus filter by completion status or credit hours.
- Controlled modal form for adding and editing courses with validation and progress slider.

![CampusConnect Courses](./docs/screenshots/courses.png)

</details>

<details>
<summary><strong>3. Assignments Tracker (<code>/assignments</code>) — Status, Priority &amp; Sorting</strong></summary>

- Color-coded cards and badges for **Pending**, **Completed**, **Overdue** (auto-detected when due date &lt; today), and **High Priority**.
- One-click completion toggle that immediately updates Dashboard statistics and Navbar alert counts.
- Multi-filter toolbar: Search + Status filter + Priority filter + Due Date sort (Earliest / Latest).

![CampusConnect Assignments](./docs/screenshots/assignments.png)

</details>

<details>
<summary><strong>4. Study Planner (<code>/planner</code>) — Monthly Calendar &amp; Time Validation</strong></summary>

- Visual monthly calendar with Previous / Today / Next navigation and current-date highlight.
- Displays scheduled study sessions inside calendar cells; click any date to add a session.
- Validates time ranges to prevent invalid schedules (`endTime <= startTime`).
- Right-side panel with Study Progress bar and Today's Sessions checklist.

![CampusConnect Study Planner](./docs/screenshots/planner.png)

</details>

<details>
<summary><strong>5. Academic Resources (<code>/resources</code>) — Open Library API &amp; Reading List</strong></summary>

- Live `fetch()` + `useEffect()` integration with `https://openlibrary.org/search.json`.
- Quick topic suggestion chips (`computer science`, `data structures`, `database systems`, `artificial intelligence`, `web development`).
- Resilient UI states: `LoadingSpinner`, error alert banner, `EmptyState`, and missing-cover fallback.
- Persistent **Reading List** sidebar with save/remove toggles and external Open Library links.

![CampusConnect Academic Resources](./docs/screenshots/resources.png)

</details>

---

## 🏗 Architecture

```mermaid
flowchart LR
    LS[(localStorage)] <-->|useLocalStorage| CTX[StudentContext.jsx]
    API[(Open Library API)] -->|fetch + useEffect| OL[openLibrary.js]
    CTX --> NAV[Sidebar & Navbar]
    CTX --> P1[Dashboard /]
    CTX --> P2[Courses /courses]
    CTX --> P3[Assignments /assignments]
    CTX --> P4[Study Planner /planner]
    CTX --> P5[Resources /resources]
    OL --> P5
```

<details>
<summary><strong>📂 Click to expand Folder &amp; File Structure</strong></summary>

```text
campusconnect/
├── docs/
│   └── screenshots/          # Verified page screenshots used in README & report
├── src/
│   ├── components/           # 9 reusable UI components
│   │   ├── AssignmentCard.jsx
│   │   ├── CourseCard.jsx
│   │   ├── EmptyState.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatCard.jsx
│   ├── context/
│   │   └── StudentContext.jsx # Global state & immutable CRUD actions
│   ├── hooks/
│   │   └── useLocalStorage.js # Custom localStorage synchronization hook
│   ├── pages/
│   │   ├── Assignments.jsx
│   │   ├── Courses.jsx
│   │   ├── Dashboard.jsx
│   │   ├── NotFound.jsx
│   │   ├── Planner.jsx
│   │   └── Resources.jsx
│   ├── services/
│   │   └── openLibrary.js     # Open Library Search & Covers API client
│   ├── styles/                # Modular CSS3 stylesheets
│   ├── utils/
│   │   └── academicUtils.js   # Date, overdue & study-hour helpers
│   ├── App.jsx
│   └── main.jsx
├── CampusConnect_Project_Report.docx
├── index.html
├── package.json
├── vercel.json                # SPA rewrite rule for Vercel route refreshes
└── README.md
```

</details>

---

## 🧠 JavaScript & React Concepts

<details open>
<summary><strong>Concept Matrix (ES6+ &amp; React.js)</strong></summary>

| Category | Concept | Usage in CampusConnect | File |
| :--- | :--- | :--- | :--- |
| **JavaScript** | Functions & Arrow Functions | Event handlers, component definitions, date/hour utilities | [`academicUtils.js`](./src/utils/academicUtils.js) |
| **JavaScript** | Arrays & Objects | Structured academic state collections | [`StudentContext.jsx`](./src/context/StudentContext.jsx) |
| **JavaScript** | `map()` | Rendering cards, table rows, calendar cells & immutable edits | [`Courses.jsx`](./src/pages/Courses.jsx) |
| **JavaScript** | `filter()` | Live search, status/priority filtering & item deletion | [`Assignments.jsx`](./src/pages/Assignments.jsx) |
| **JavaScript** | `find()` | Duplicate check before saving to Reading List | [`StudentContext.jsx`](./src/context/StudentContext.jsx) |
| **JavaScript** | Destructuring | Cleanly extracting props, context & object fields | [`CourseCard.jsx`](./src/components/CourseCard.jsx) |
| **JavaScript** | Spread Operator (`...`) | Immutable state updates across CRUD actions | [`StudentContext.jsx`](./src/context/StudentContext.jsx) |
| **React** | `useState` & `useEffect` | Form inputs, modals, `localStorage` sync & API fetching | [`Resources.jsx`](./src/pages/Resources.jsx) |
| **React** | Context API | Sharing global state across all 5 pages | [`StudentContext.jsx`](./src/context/StudentContext.jsx) |
| **React** | React Router DOM | `BrowserRouter`, `Routes`, `NavLink`, `useNavigate`, `useSearchParams` | [`App.jsx`](./src/App.jsx) |
| **React** | Controlled Forms | Validated inputs for courses, assignments & study sessions | [`Planner.jsx`](./src/pages/Planner.jsx) |

</details>

---

## 🌐 API Used

- **Open Library Search API**: `https://openlibrary.org/search.json?q=<query>&limit=16`
- **Open Library Covers API**: `https://covers.openlibrary.org/b/id/<cover_i>-M.jpg`

---

## 🚀 Installation & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

### Live Links & Vercel Deployment
- **Live Application**: [https://mohsincampusconnect.vercel.app/](https://mohsincampusconnect.vercel.app/)
- **GitHub Repository**: [https://github.com/Mohsin-FIdai/mohsincampusconnect](https://github.com/Mohsin-FIdai/mohsincampusconnect)

The included [`vercel.json`](./vercel.json) configures a catch-all rewrite to `/index.html` so React Router routes work cleanly on browser refresh. When deploying on Vercel, set:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

---

## 📄 Project Report

A complete Microsoft Word report with all features, architecture tables, concept matrix, and embedded screenshots is included at [`CampusConnect_Project_Report.docx`](./CampusConnect_Project_Report.docx).

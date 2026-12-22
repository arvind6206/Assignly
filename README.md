# Assignly — Course & Student Assignment Management System

Assignly is a polished, responsive React web application for managing university courses, student groups, and assignment submissions. Professors organize coursework by course, publish Individual or Group assignments with date-and-time deadlines and OneDrive submission links, and inspect submission drill-downs—while students enroll in courses, form or join groups, and acknowledge submissions with timestamps.

The frontend operates completely standalone using JSON seed data, React Context API, simulated JWT sessions, and `localStorage` persistence.

---

## Tech Stack

- **React 19** & **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **React Context API** + `localStorage` persistence
- **Lucide React** icons
- **React Hot Toast** notifications
- **Oxlint** for linting

---

## Setup Steps

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/arvind6206/Assignly.git
cd Assignly/frontend

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

### Available Scripts (run inside `frontend/`)

```bash
# Run linter (oxlint)
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

### Demo Accounts & Registration

You can **Register** a brand-new Student or Professor account on the login page, or use any seeded demo account (password for all demo accounts: `password123`, plus one-click quick-fill buttons on the Sign In tab):

- **Professors (`admin`):**
  - `Professor Sharma` — `sharma@example.com`
  - `Professor Singh` — `singh@example.com`
- **Students (`student`):**
  - `Arvind Vishwkarma` — `arvind@example.com` *(Leader of `CodeCrafters` in CS301)*
  - `Rahul Kumar` — `rahul@example.com` *(Member of `CodeCrafters` in CS301)*
  - `Priya Singh` — `priya@example.com` *(Leader of `Pixel Builders` in CS301)*
  - `Aman Verma` — `aman@example.com`
  - `Sneha Gupta` — `sneha@example.com` *(Not in any CS301 group yet)*

---

## Folder Structure

```text
Assignly/
├── .gitignore
├── README.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── .oxlintrc.json
    ├── public/
    └── src/
        ├── App.jsx                                 # Role-protected routes & toast provider
        ├── main.jsx                                # App entry point (Router + Context providers)
        ├── index.css                               # Tailwind v4 & Inter font styling
        ├── assets/                                 # Static images & SVGs
        ├── context/
        │   ├── AuthContext.jsx                     # Login, Register, simulated JWT session & logout
        │   └── AssignmentContext.jsx               # Courses, groups, assignments & submission state
        ├── data/
        │   ├── user.json                           # Seed professor & student accounts
        │   ├── courses.json                        # Seed semester courses
        │   ├── groups.json                         # Seed course groups & leaders
        │   ├── assignment.json                     # Seed Individual/Group OneDrive assignments
        │   └── submissions.json                    # Seed individual & group acknowledgements
        ├── routes/
        │   └── ProtectedRoute.jsx                  # JWT session check & role-based route guard
        ├── utils/
        │   ├── jwt.js                              # Simulated JWT sign/parse/verify & storage
        │   ├── localStorage.js                     # Fault-tolerant localStorage helpers
        │   ├── helpers.js                          # Formatting, deadline overdue & percentage helpers
        │   └── validators.js                       # Auth, course, group, deadline & OneDrive validators
        ├── pages/
        │   ├── Login.jsx                           # Sign In & Register forms with validation (/)
        │   ├── AdminDashboard.jsx                  # Professor course cards & stats (/admin)
        │   ├── AdminCourseAssignments.jsx          # Course assignments CRUD & tracking (/admin/courses/:courseId)
        │   ├── AdminAssignments.jsx                # Cross-course assignments view (/admin/assignments)
        │   ├── AdminStudents.jsx                   # Per-student tracking across courses (/admin/students)
        │   ├── StudentDashboard.jsx                # Enrolled course cards & stats (/student)
        │   ├── StudentCourseAssignments.jsx        # Course assignments & group panel (/student/courses/:courseId)
        │   ├── StudentAssignments.jsx              # Cross-course assignments view (/student/assignments)
        │   ├── StudentGroups.jsx                   # Course group creation & joining hub (/student/groups)
        │   ├── StudentProgress.jsx                 # Academic progress breakdown (/student/progress)
        │   └── NotFound.jsx                        # Fallback 404 page (*)
        └── components/
            ├── auth/
            │   ├── DemoAccountPicker.jsx           # One-click demo credential filler
            │   ├── LoginIllustrator.jsx            # Split-screen branding panel
            │   └── RoleSelector.jsx                # Student / Professor role selector
            ├── common/
            │   ├── Button.jsx                      # Variant/size button with loading state
            │   ├── ConfirmModal.jsx                # Accessible confirmation modal
            │   ├── CourseCard.jsx                  # Shared course card for Professor & Student dashboards
            │   ├── EmptyState.jsx                  # Empty/no-results placeholder
            │   ├── Input.jsx                       # Accessible input/textarea with validation error
            │   ├── Loader.jsx                      # Loading indicator
            │   ├── Modal.jsx                       # Accessible dialog (Escape close & scroll lock)
            │   ├── ProgressBar.jsx                 # Progress bar with semantic color thresholds
            │   ├── StatCard.jsx                    # KPI metric card
            │   └── StatusBadge.jsx                 # Submitted / Pending / Overdue badge
            ├── layout/
            │   ├── DashboardLayout.jsx             # Responsive shell (Sidebar + Sticky Navbar + Main)
            │   ├── Navbar.jsx                      # Sticky header with user avatar & role
            │   └── Sidebar.jsx                     # Role-aware navigation & logout
            ├── admin/
            │   ├── AdminStats.jsx                  # Professor KPI summary cards
            │   ├── AssignmentCard.jsx              # Professor assignment card with student/group counts
            │   ├── AssignmentForm.jsx              # Deadline (date+time), OneDrive & type form
            │   ├── AssignmentModals.jsx            # Shared Create/Edit/Delete/Tracking modal manager
            │   ├── CourseFormModal.jsx             # Course creation modal
            │   └── SubmissionTracker.jsx           # Drill-down list for Individual & Group submissions
            └── student/
                ├── AssignmentCard.jsx              # Student assignment card (Individual & Group states)
                ├── EnrollCourseModal.jsx           # Semester course enrollment modal
                ├── GroupModal.jsx                  # Create group (leader) or join existing group modal
                ├── StudentProgress.jsx             # Overall completion & status breakdown view
                ├── StudentStats.jsx                # Student KPI summary cards
                └── SubmissionConfirmModal.jsx      # Two-step submission acknowledgement dialog
```

---

## Component Architecture

Assignly is organized into four clean layers inside `frontend/src/`:

1. **Global State & Auth Layer (`context/AuthContext.jsx`, `context/AssignmentContext.jsx`)**
   - `AuthProvider` wraps `AssignmentProvider` so all course, group, assignment, and submission queries automatically scope to the authenticated user.
   - `AuthContext` manages both seed and newly registered users in `localStorage`, issues and validates simulated JWT session tokens (`assignly_token`), and exposes `login`, `register`, and `logout`.
   - `AssignmentContext` acts as the single source of truth for `courses`, `groups`, `assignments`, and `submissions`, maintaining referential integrity across role actions.

2. **Routing & Layout Layer (`App.jsx`, `ProtectedRoute.jsx`, `DashboardLayout.jsx`)**
   - `ProtectedRoute` verifies an active, unexpired simulated JWT token and enforces `user.role === allowedRole` before rendering dashboard pages.
   - `DashboardLayout` pairs a collapsible mobile / fixed desktop `Sidebar` with a sticky `Navbar`, ensuring consistent navigation across `/admin/*` and `/student/*` routes.

3. **Shared UI Primitives (`components/common/`)**
   - Reusable building blocks (`CourseCard`, `Modal`, `ConfirmModal`, `Button`, `Input`, `StatCard`, `ProgressBar`, `StatusBadge`, `EmptyState`) decouple visual polish and accessibility from domain logic.

4. **Role-Specific Domain Modules (`components/admin/`, `components/student/`, `components/auth/`)**
   - **Professor workflow:** Course cards (`AdminDashboard`) drill into `AdminCourseAssignments` -> `AssignmentCard` -> `AssignmentModals` (`AssignmentForm` & `SubmissionTracker` drill-down).
   - **Student workflow:** Enrolled course cards (`StudentDashboard`) drill into `StudentCourseAssignments` -> `GroupModal` & `AssignmentCard` -> `SubmissionConfirmModal`.

---

## Key Design Decisions

1. **Simulated JWT-Style Session Storage (`utils/jwt.js`)**
   - Without a backend server, `AuthContext` creates a base64url-encoded `header.payload.signature` token with `sub`, `role`, `iat`, and `exp` claims stored in `localStorage` (`assignly_token`). `ProtectedRoute` and `AuthContext` validate both token structure and expiration on startup and route transitions, and `logout()` clears the session cleanly.

2. **Course-First Navigation Hierarchy**
   - Both Professor and Student dashboards center on **Course Cards** (`CourseCard.jsx`), mirroring real academic semesters. Clicking any course card routes directly to that course's dedicated Assignments page (`/admin/courses/:courseId` or `/student/courses/:courseId`), while cross-course views (`/admin/assignments`, `/student/assignments`) remain one click away in the sidebar.

3. **Unified Individual & Group Submission Engine**
   - Assignments carry `submissionType: "individual" | "group"`.
   - For **Individual** assignments, each enrolled student independently confirms `"Yes, I have submitted"` via `SubmissionConfirmModal`, storing `{ studentId, acknowledgedBy, submittedAt }`.
   - For **Group** assignments, `AssignmentContext` enforces **one group per student per course** and **leader-only acknowledgement**:
     - Students without a group see `"You are not part of any group. Create or join one to submit this assignment."` with an inline action button to open `GroupModal`.
     - Only `group.leaderId` can trigger the confirmation modal; once acknowledged, every group member automatically sees `"Acknowledged by [Leader] on [date and time]"`.
     - Professors see group-level completion (`X of Y groups submitted`) and a drill-down listing each group, its leader, all members, acknowledgement timestamp, plus any ungrouped enrolled students.

4. **Date-and-Time Deadlines & OneDrive Validation**
   - Assignment deadlines use `YYYY-MM-DDTHH:mm` (`<input type="datetime-local">`), enabling exact hour-and-minute deadline tracking and accurate overdue highlighting across cards, filters, and drill-down views.
   - `validators.js` validates OneDrive / SharePoint links (`onedrive.live.com`, `1drv.ms`, `*.onedrive.com`, `*.sharepoint.com`) and enforces future deadlines on creation while allowing professors to edit descriptions or titles on existing assignments without being blocked by an earlier deadline.

5. **Schema-Validated `localStorage` Persistence**
   - `AssignmentContext` validates each `localStorage` collection (`courses`, `groups`, `assignments`, `submissions`) on boot before hydrating state. If data is missing, corrupted, or from an older schema version, it safely falls back to and re-seeds from the JSON seed files without crashing.

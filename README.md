# Assignly — Student Assignment Management System

Assignly is a responsive React-based frontend assignment management platform that allows professors to create and distribute assignments, monitor student submissions, and track class completion rates—while enabling students to view coursework, access Google Drive submission links, confirm submissions, and monitor their academic progress.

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
git clone <your-repository-url>
cd Assignly

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

### Available Scripts

```bash
# Run linter (oxlint)
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

### Demo Accounts

No password is required—select a role (`Student` or `Professor`) and choose an account on the login screen:

- **Professors (`admin`):**
  - `Professor Sharma`
  - `Professor Singh`
- **Students (`student`):**
  - `Arvind Vishwkarma`
  - `Rahul Kumar`
  - `Priya Singh`
  - `Aman Verma`
  - `Sneha Gupta`

---

## Folder Structure

```text
Assignly/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx                         # Route definitions & toast container
    ├── main.jsx                        # App entry point wrapped with Router & Context providers
    ├── index.css                       # Global styles, Inter font & Tailwind v4 import
    ├── assets/                         # Static image/SVG assets
    ├── context/
    │   ├── AuthContext.jsx             # Current user state, login/logout & userId persistence
    │   └── AssignmentContext.jsx       # Role-scoped assignments, submissions & CRUD actions
    ├── data/
    │   ├── user.json                   # Predefined professor & student seed accounts
    │   ├── assignment.json             # Initial seed assignments
    │   └── submissions.json            # Initial seed submission records
    ├── routes/
    │   └── ProtectedRoute.jsx          # Role-based route guard & unauthenticated redirect
    ├── utils/
    │   ├── localStorage.js             # Fault-tolerant localStorage read/write/remove helpers
    │   ├── helpers.js                  # Percentage, date/time formatting, overdue & ID helpers
    │   └── validators.js               # Assignment form & Google Drive URL validation
    ├── pages/
    │   ├── Login.jsx                   # Split-screen role & account login page (/)
    │   ├── AdminDashboard.jsx          # Professor overview & recent assignments (/admin)
    │   ├── AdminAssignments.jsx        # Full assignment CRUD, search & filters (/admin/assignments)
    │   ├── AdminStudents.jsx           # Per-student submission tracking (/admin/students)
    │   ├── StudentDashboard.jsx        # Student overview & priority tasks (/student)
    │   ├── StudentAssignments.jsx      # Filterable assigned tasks & submission flow (/student/assignments)
    │   ├── StudentProgress.jsx         # Overall & status-categorized progress view (/student/progress)
    │   └── NotFound.jsx                # Fallback 404 page for invalid routes (*)
    └── components/
        ├── auth/
        │   ├── LoginIllustrator.jsx    # Desktop indigo gradient branding panel
        │   ├── RoleSelector.jsx        # Student / Professor toggle cards
        │   └── UserSelector.jsx        # Account dropdown filtered by role
        ├── common/
        │   ├── Button.jsx              # Variant & size-based button with loading state
        │   ├── Input.jsx               # Accessible input/textarea with label & inline errors
        │   ├── Modal.jsx               # Accessible dialog (Escape close, backdrop, scroll lock)
        │   ├── ConfirmModal.jsx        # Reusable confirmation dialog for destructive/submit actions
        │   ├── StatCard.jsx            # Dashboard metric summary card
        │   ├── ProgressBar.jsx         # Accessible progress indicator with auto color thresholds
        │   ├── StatusBadge.jsx         # Submitted / Pending / Overdue status pill
        │   ├── EmptyState.jsx          # Consistent empty/no-results placeholder
        │   └── Loader.jsx              # Spinner component for loading states
        ├── layout/
        │   ├── DashboardLayout.jsx     # Shell combining Sidebar, Sticky Navbar & main content
        │   ├── Navbar.jsx              # Sticky header with mobile menu trigger & user initials
        │   └── Sidebar.jsx             # Responsive navigation drawer with active links & logout
        ├── admin/
        │   ├── AdminStats.jsx          # Professor KPI summary cards
        │   ├── AssignmentCard.jsx      # Professor assignment card with progress & actions
        │   ├── AssignmentForm.jsx      # Validated create/edit assignment form
        │   ├── AssignmentModals.jsx    # Shared modal controller for Create/Edit/Delete/Track
        │   ├── StudentSelector.jsx     # Multi-select & "Assign to All Students" control
        │   └── SubmissionTracker.jsx   # Per-assignment student submission table & filters
        └── student/
            ├── StudentStats.jsx        # Student KPI summary cards
            ├── AssignmentCard.jsx      # Student assignment card with Drive link & submit action
            ├── SubmissionConfirmModal.jsx # Two-step submission confirmation dialog
            └── StudentProgress.jsx     # Overall progress card & status breakdown list
```

---

## Component Architecture

Assignly follows a layered, modular architecture that separates **global state**, **routing**, **shared UI primitives**, **domain components**, and **page containers**:

1. **Provider Layer (`main.jsx` -> `AuthContext` -> `AssignmentContext`)**
   - `AuthProvider` wraps `AssignmentProvider` so assignment data automatically scopes to the active user (`user.role` and `user.id`).
   - `AuthContext` manages login/logout and restores `userId` from `localStorage`.
   - `AssignmentContext` exposes `myAssignments` plus role-guarded mutations (`createAssignment`, `updateAssignment`, `deleteAssignment`, `submitAssignment`) and lookup selectors (`getAssignmentSubmissions`, `getSubmissionRecord`, `getSubmissionStatus`).

2. **Routing & Layout Layer (`App.jsx`, `ProtectedRoute`, `DashboardLayout`)**
   - `ProtectedRoute` verifies authentication and checks `user.role === allowedRole`, redirecting unauthenticated visitors to `/` and cross-role navigation back to the user's own dashboard.
   - `DashboardLayout` composes a fixed desktop / collapsible mobile `Sidebar`, a sticky `Navbar` with user initials, and a responsive `<main>` container shared across all 6 dashboard pages.

3. **Reusable UI Primitives (`components/common/`)**
   - All forms, dialogs, cards, badges, and progress indicators are built from shared primitives (`Button`, `Input`, `Modal`, `ConfirmModal`, `StatCard`, `ProgressBar`, `StatusBadge`, `EmptyState`).
   - Domain dialogs (`AssignmentModals` for professors and `SubmissionConfirmModal` for students) compose `Modal` and `ConfirmModal` so dashboard overview pages and management pages share identical modal behavior without duplicated state or markup.

4. **Role-Specific Domain Components (`components/admin/`, `components/student/`, `components/auth/`)**
   - **Professor flow:** `AdminStats` -> `AssignmentCard` -> `AssignmentModals` (`AssignmentForm` + `StudentSelector`, `ConfirmModal`, `SubmissionTracker`).
   - **Student flow:** `StudentStats` -> `AssignmentCard` -> `SubmissionConfirmModal` -> `StudentProgress`.

---

## Key Design Decisions

1. **Sparse Submission Model (Missing Record = Pending)**
   - `submissions.json` and `localStorage` only store completed submissions (`{ id, assignmentId, studentId, status: "submitted", submittedAt }`). Any assigned student without a matching submission record is treated as `pending` (or `overdue` if `dueDate` has passed).
   - This avoids having to pre-generate or synchronize placeholder submission records whenever a professor creates or edits an assignment's `assignedTo` list.

2. **Data Integrity on Assignment Edits & Deletions**
   - When a professor edits an assignment and removes students from `assignedTo`, `AssignmentContext` automatically prunes submission records belonging to removed students while preserving submissions for students who remain assigned.
   - Deleting an assignment removes both the assignment and all associated submission records so dashboard statistics immediately stay consistent.

3. **Two-Step External Submission Flow**
   - Rather than handling file uploads on the frontend, students open the professor-provided Google Drive/Docs link (`rel="noopener noreferrer"`), upload externally, and click **"Yes, I have submitted"**, which opens `SubmissionConfirmModal`.
   - Cancelling leaves the status unchanged; confirming records an ISO timestamp (`submittedAt`), disables re-submission, and blocks duplicate submissions at the context level.

4. **Mutually Exclusive Student Status Classification**
   - For student metrics and progress views, each assigned task falls into exactly one state: **Submitted**, **Overdue** (`dueDate` end-of-day passed and not submitted), or **Pending** (due date upcoming and not submitted), ensuring `Submitted + Pending + Overdue === Total Assigned`.

5. **Resilient `localStorage` Initialization & Validation**
   - `localStorage.js` wraps reads, writes, and removals in `try/catch` blocks so storage quota or privacy-mode errors do not crash the UI.
   - On startup, `AssignmentContext` validates that stored `assignments` and `submissions` are valid arrays of objects with IDs; if missing or corrupted, it safely falls back to and re-seeds from `assignment.json` and `submissions.json`.

6. **Centralized Form & URL Validation**
   - `validators.js` validates non-empty/bounded titles and descriptions, real calendar dates (`YYYY-MM-DD`), valid `drive.google.com` / `docs.google.com` URLs, and non-empty student selection. When editing an existing assignment, unchanged past due dates are permitted so professors can update titles or student lists without being blocked.

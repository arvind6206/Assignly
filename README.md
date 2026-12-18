# Assignly — Student Assignment Management System

Assignly is a responsive React-based frontend assignment management platform that allows professors to create and distribute assignments, monitor student submissions, and track class completion rates—while enabling students to view coursework, access Google Drive submission links, confirm submissions, and monitor their academic progress.

## Tech Stack

- **React 19** & **Vite**
- **Tailwind CSS v4**
- **React Router DOM**
- **React Context API** + `localStorage` persistence
- **Lucide React** icons
- **React Hot Toast** notifications

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## Demo Accounts

No password is required—select a role and account on the login screen:

- **Professors:**
  - Professor Sharma
  - Professor Singh
- **Students:**
  - Arvind Vishwkarma
  - Rahul Kumar
  - Priya Singh
  - Aman Verma
  - Sneha Gupta

## Key Features

- **Role-Based Access & Persistence:** Separate Professor (`/admin/*`) and Student (`/student/*`) dashboards with `localStorage` persistence across refreshes.
- **Professor Dashboard:** Create, edit, and delete assignments; allocate to all or selected students; track individual student submission status and timestamps; monitor class completion percentages.
- **Student Dashboard:** View assigned tasks, open Google Drive submission links, complete two-step submission confirmation (preventing duplicates), and monitor submitted, pending, and overdue assignments.

# EduVerse — Online Learning Platform

A production-ready single-page online learning platform with 10 complete courses, dashboards, quizzes, certificates, dark/light mode, and a polished navy/teal UI.

## Run & Operate

- `pnpm --filter @workspace/learning-platform run dev` — run the frontend (port 19688)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- React 18 + Vite + Tailwind CSS v4
- Routing: wouter v3
- State: zustand (auth), localStorage (enrollment/progress/bookmarks)
- Charts: recharts
- UI: shadcn/ui components
- No backend — all data is mock/localStorage-based

## Where things live

- `artifacts/learning-platform/src/data/courses.ts` — 10 complete courses with modules/lessons
- `artifacts/learning-platform/src/data/quizzes.ts` — quiz data linked to lessons
- `artifacts/learning-platform/src/lib/auth.ts` — zustand auth store + mock users
- `artifacts/learning-platform/src/lib/storage.ts` — all localStorage helpers (enrollments, bookmarks, quiz results, notifications, theme)
- `artifacts/learning-platform/src/components/` — Layout, Header, Sidebar, CourseCard, ProgressRing
- `artifacts/learning-platform/src/pages/` — Home, Courses, CourseDetail, LessonPlayer, StudentDashboard, InstructorDashboard, CreateCourse, Profile, Login, Certificate

## Routes

- `/` — Home (hero, featured courses, testimonials, CTA)
- `/courses` — Course catalog with search, filter, sort
- `/courses/:id` — Course detail (overview, curriculum, instructor, reviews)
- `/learn/:courseId/:lessonId` — Lesson player (video, quiz, reading, assignment)
- `/dashboard` — Student dashboard (progress, charts, certificates)
- `/instructor` — Instructor dashboard (analytics, course management)
- `/create-course` — Multi-step course creation wizard
- `/profile` — User profile editor + achievements
- `/login` — Auth page (sign in / create account)
- `/certificates/:id` — Printable certificate of completion

## Demo Credentials

- Student: `student@demo.com` / `demo123`
- Instructor: `instructor@demo.com` / `demo123`

## Architecture decisions

- All persistence via localStorage (no backend required)
- zustand for auth state (persisted to `eduverse_auth` key)
- wouter for routing with `BASE_URL` base path support
- Navy/teal CSS theme defined in `index.css` with full dark mode support
- Login page bypasses the Layout wrapper (full-screen split design)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `BASE_URL` from Vite env is used as the wouter Router base — trim trailing slash
- All localStorage keys prefixed with `eduverse_`
- LessonPlayer lesson sidebar is hidden on mobile (<lg)

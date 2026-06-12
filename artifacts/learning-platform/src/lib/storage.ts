export interface Enrollment {
  enrolledAt: string;
  progress: number;
  completedLessons: string[];
  lastLesson?: string;
}

export interface Notification {
  id: string;
  type: "enrollment" | "quiz" | "completion" | "achievement";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface QuizResult {
  score: number;
  passed: boolean;
  attempts: number;
  lastAttempt: string;
}

const KEYS = {
  enrollments: "eduverse_enrollments",
  bookmarks: "eduverse_bookmarks",
  quizResults: "eduverse_quiz_results",
  notifications: "eduverse_notifications",
  theme: "eduverse_theme",
  activity: "eduverse_activity",
};

function get<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function set<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Enrollments
export function getEnrollments(): Record<string, Enrollment> {
  return get<Record<string, Enrollment>>(KEYS.enrollments, {});
}

export function enroll(courseId: string, firstLessonId?: string): void {
  const enrollments = getEnrollments();
  if (!enrollments[courseId]) {
    enrollments[courseId] = {
      enrolledAt: new Date().toISOString(),
      progress: 0,
      completedLessons: [],
      lastLesson: firstLessonId,
    };
    set(KEYS.enrollments, enrollments);
    addNotification({
      type: "enrollment",
      title: "Course Enrolled",
      message: "You have successfully enrolled in the course.",
    });
  }
}

export function isEnrolled(courseId: string): boolean {
  return !!getEnrollments()[courseId];
}

export function completeLesson(courseId: string, lessonId: string, totalLessons: number): void {
  const enrollments = getEnrollments();
  if (!enrollments[courseId]) return;
  const e = enrollments[courseId];
  if (!e.completedLessons.includes(lessonId)) {
    e.completedLessons.push(lessonId);
    e.progress = Math.round((e.completedLessons.length / totalLessons) * 100);
    e.lastLesson = lessonId;
    set(KEYS.enrollments, enrollments);
    addActivity(`lesson:${lessonId}`);
    if (e.progress === 100) {
      addNotification({
        type: "completion",
        title: "Course Complete!",
        message: "Congratulations! You have completed the course.",
      });
    }
  }
}

export function isLessonCompleted(courseId: string, lessonId: string): boolean {
  return getEnrollments()[courseId]?.completedLessons.includes(lessonId) ?? false;
}

// Bookmarks
export function getBookmarks(): string[] {
  return get<string[]>(KEYS.bookmarks, []);
}

export function toggleBookmark(courseId: string): boolean {
  const bookmarks = getBookmarks();
  const idx = bookmarks.indexOf(courseId);
  if (idx === -1) {
    bookmarks.push(courseId);
    set(KEYS.bookmarks, bookmarks);
    return true;
  } else {
    bookmarks.splice(idx, 1);
    set(KEYS.bookmarks, bookmarks);
    return false;
  }
}

export function isBookmarked(courseId: string): boolean {
  return getBookmarks().includes(courseId);
}

// Quiz results
export function getQuizResults(): Record<string, QuizResult> {
  return get<Record<string, QuizResult>>(KEYS.quizResults, {});
}

export function saveQuizResult(quizId: string, score: number, total: number): void {
  const results = getQuizResults();
  const prev = results[quizId];
  const passed = score / total >= 0.7;
  results[quizId] = {
    score,
    passed,
    attempts: (prev?.attempts ?? 0) + 1,
    lastAttempt: new Date().toISOString(),
  };
  set(KEYS.quizResults, results);
  if (passed) {
    addNotification({
      type: "quiz",
      title: "Quiz Passed!",
      message: `You scored ${score}/${total} on the quiz.`,
    });
  }
}

// Notifications
export function getNotifications(): Notification[] {
  return get<Notification[]>(KEYS.notifications, []);
}

export function addNotification(n: Omit<Notification, "id" | "read" | "createdAt">): void {
  const notifications = getNotifications();
  notifications.unshift({
    ...n,
    id: `n-${Date.now()}`,
    read: false,
    createdAt: new Date().toISOString(),
  });
  set(KEYS.notifications, notifications.slice(0, 20));
}

export function markAllNotificationsRead(): void {
  const notifications = getNotifications().map((n) => ({ ...n, read: true }));
  set(KEYS.notifications, notifications);
}

export function getUnreadCount(): number {
  return getNotifications().filter((n) => !n.read).length;
}

// Theme
export function getTheme(): "light" | "dark" {
  return get<"light" | "dark">(KEYS.theme, "light");
}

export function setTheme(theme: "light" | "dark"): void {
  set(KEYS.theme, theme);
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

// Activity
export function addActivity(entry: string): void {
  const activity = get<string[]>(KEYS.activity, []);
  activity.unshift(`${entry}:${new Date().toISOString()}`);
  set(KEYS.activity, activity.slice(0, 100));
}

export function getActivityHistory(): string[] {
  return get<string[]>(KEYS.activity, []);
}

// Certificates (courses with 100% progress)
export function getEarnedCertificates(enrollments: Record<string, Enrollment>): string[] {
  return Object.entries(enrollments)
    .filter(([, e]) => e.progress === 100)
    .map(([courseId]) => courseId);
}

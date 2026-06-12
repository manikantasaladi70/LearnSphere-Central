import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, Award, Flame, Clock, TrendingUp, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ProgressRing";
import { EnrolledCourseCard } from "@/components/CourseCard";
import { CourseCard } from "@/components/CourseCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { courses } from "@/data/courses";
import { getEnrollments, getBookmarks, getEarnedCertificates } from "@/lib/storage";
import { useAuthStore } from "@/lib/auth";

function generateActivityData() {
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    data.push({
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      lessons: Math.floor(Math.random() * 5),
    });
  }
  return data;
}

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const [, setLocation] = useLocation();
  const [enrollments, setEnrollments] = useState(getEnrollments());
  const bookmarkIds = getBookmarks();
  const certificates = getEarnedCertificates(enrollments);
  const activityData = generateActivityData();

  useEffect(() => {
    if (!user || user.role !== "student") {
      setLocation("/login");
    }
  }, [user, setLocation]);

  if (!user) return null;

  const enrolledCourses = courses.filter((c) => enrollments[c.id]);
  const bookmarkedCourses = courses.filter((c) => bookmarkIds.includes(c.id));
  const totalCompleted = Object.values(enrollments).reduce((acc, e) => acc + e.completedLessons.length, 0);
  const streak = 7; // Mock streak

  const stats = [
    { icon: <BookOpen className="w-5 h-5" />, label: "Enrolled Courses", value: enrolledCourses.length, color: "text-primary" },
    { icon: <Clock className="w-5 h-5" />, label: "Lessons Completed", value: totalCompleted, color: "text-blue-500" },
    { icon: <Award className="w-5 h-5" />, label: "Certificates Earned", value: certificates.length, color: "text-amber-500" },
    { icon: <Flame className="w-5 h-5" />, label: "Day Streak", value: `${streak} days`, color: "text-rose-500" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {user.name.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground mt-1">Keep up the momentum — you're doing great.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="bg-card border border-card-border rounded-xl p-5">
            <div className={`${s.color} mb-3`}>{s.icon}</div>
            <div className="text-2xl font-bold text-foreground">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress rings for enrolled courses */}
      {enrolledCourses.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-bold text-foreground mb-5">Course Progress</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {enrolledCourses.map((course) => {
              const progress = enrollments[course.id]?.progress ?? 0;
              return (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <div className="bg-card border border-card-border rounded-xl p-4 flex flex-col items-center gap-3 hover:shadow-md transition-shadow cursor-pointer">
                    <ProgressRing progress={progress} size={72} strokeWidth={6} />
                    <p className="text-xs font-medium text-foreground text-center line-clamp-2">{course.title}</p>
                    <Badge variant="outline" className="text-[10px]">{course.level}</Badge>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Continue learning */}
      {enrolledCourses.length > 0 ? (
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-foreground">Continue Learning</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {enrolledCourses.map((course) => (
              <EnrolledCourseCard
                key={course.id}
                course={course}
                progress={enrollments[course.id]?.progress ?? 0}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-10 bg-card border border-dashed border-card-border rounded-xl p-12 text-center">
          <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
          <h3 className="font-semibold text-foreground mb-2">No courses yet</h3>
          <p className="text-sm text-muted-foreground mb-5">Enroll in a course to start tracking your progress.</p>
          <Link href="/courses"><Button>Browse Courses</Button></Link>
        </div>
      )}

      {/* Activity chart */}
      <div className="mb-10 bg-card border border-card-border rounded-xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold text-foreground">Learning Activity (Last 30 days)</h2>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={activityData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} interval={6} />
            <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--card-border))", borderRadius: "8px", fontSize: "12px" }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Line type="monotone" dataKey="lessons" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Certificates */}
      {certificates.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" /> Certificates Earned
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((courseId) => {
              const course = courses.find((c) => c.id === courseId);
              if (!course) return null;
              return (
                <Link key={courseId} href={`/certificates/${courseId}`}>
                  <div className="bg-card border border-card-border rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer">
                    <Award className="w-8 h-8 text-amber-500 mb-3" />
                    <p className="font-semibold text-sm text-foreground">{course.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">Completed</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Bookmarks */}
      {bookmarkedCourses.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-primary" /> Saved Courses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {bookmarkedCourses.map((course) => (
              <CourseCard key={course.id} course={course} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

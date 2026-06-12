import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Users, Star, BookOpen, TrendingUp, PenSquare, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from "recharts";
import { courses } from "@/data/courses";
import { useAuthStore } from "@/lib/auth";

function generateMonthlyData() {
  return ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => ({
    month,
    students: Math.floor(Math.random() * 800) + 200,
    completions: Math.floor(Math.random() * 200) + 50,
  }));
}

const MOCK_STUDENTS = [
  { name: "Alex Rivera", course: "Complete Web Development Bootcamp", progress: 68, lastActive: "2 hours ago", status: "active" },
  { name: "Maria G.", course: "React - The Complete Guide", progress: 100, lastActive: "1 day ago", status: "completed" },
  { name: "James T.", course: "Python for Everybody", progress: 34, lastActive: "3 days ago", status: "active" },
  { name: "Priya S.", course: "JavaScript Algorithms", progress: 52, lastActive: "1 week ago", status: "inactive" },
  { name: "Tyler B.", course: "SQL & Database Design", progress: 88, lastActive: "4 hours ago", status: "active" },
];

export default function InstructorDashboard() {
  const { user } = useAuthStore();
  const [, setLocation] = useLocation();
  const monthlyData = generateMonthlyData();

  useEffect(() => {
    if (!user || user.role !== "instructor") {
      setLocation("/login");
    }
  }, [user, setLocation]);

  if (!user) return null;

  const instructorCourses = courses.filter((c) => c.instructor.name === user.name).length > 0
    ? courses.filter((c) => c.instructor.name === user.name)
    : courses.slice(0, 3);

  const totalStudents = instructorCourses.reduce((acc, c) => acc + c.enrolled, 0);
  const avgRating = (instructorCourses.reduce((acc, c) => acc + c.rating, 0) / instructorCourses.length).toFixed(1);

  const stats = [
    { icon: <Users className="w-5 h-5" />, label: "Total Students", value: totalStudents.toLocaleString(), color: "text-primary" },
    { icon: <BookOpen className="w-5 h-5" />, label: "Published Courses", value: instructorCourses.length, color: "text-blue-500" },
    { icon: <Star className="w-5 h-5" />, label: "Average Rating", value: avgRating, color: "text-amber-500" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "This Month", value: "+1.2K", color: "text-emerald-500" },
  ];

  const enrollmentData = instructorCourses.map((c) => ({
    name: c.title.split(" ").slice(0, 3).join(" "),
    students: c.enrolled,
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Instructor Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {user.name}</p>
        </div>
        <Link href="/create-course">
          <Button className="gap-2" data-testid="button-create-course">
            <PenSquare className="w-4 h-4" /> Create Course
          </Button>
        </Link>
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="bg-card border border-card-border rounded-xl p-6">
          <h3 className="text-sm font-bold text-foreground mb-5">Enrollments by Course</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={enrollmentData} margin={{ top: 5, right: 5, bottom: 40, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} angle={-30} textAnchor="end" />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--card-border))", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-card-border rounded-xl p-6">
          <h3 className="text-sm font-bold text-foreground mb-5">Monthly Student Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--card-border))", borderRadius: "8px", fontSize: "12px" }} />
              <Line type="monotone" dataKey="students" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="New Students" />
              <Line type="monotone" dataKey="completions" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={false} name="Completions" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Course management */}
      <div className="mb-10 bg-card border border-card-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 className="font-bold text-foreground text-sm">Your Courses</h3>
          <Link href="/create-course">
            <Button size="sm" variant="outline" className="gap-1 text-xs">
              <PenSquare className="w-3.5 h-3.5" /> New Course
            </Button>
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground">Course</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground">Students</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground">Rating</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground">Lessons</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground">Status</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {instructorCourses.map((course) => (
                <tr key={course.id} className="hover:bg-muted/20 transition-colors" data-testid={`row-course-${course.id}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={course.thumbnail} alt={course.title} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">{course.title}</p>
                        <p className="text-xs text-muted-foreground">{course.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right text-muted-foreground">{course.enrolled.toLocaleString()}</td>
                  <td className="px-4 py-4 text-right">
                    <span className="flex items-center justify-end gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-foreground font-medium">{course.rating}</span>
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right text-muted-foreground">{course.totalLessons}</td>
                  <td className="px-4 py-4 text-center">
                    <Badge className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Published</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href="/create-course">
                        <button className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" data-testid={`button-edit-${course.id}`}>
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                      </Link>
                      <button className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors" data-testid={`button-delete-${course.id}`}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student progress table */}
      <div className="bg-card border border-card-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="font-bold text-foreground text-sm">Student Progress</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground">Student</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">Course</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground">Progress</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground">Last Active</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_STUDENTS.map((s) => (
                <tr key={s.name} className="hover:bg-muted/20 transition-colors" data-testid={`row-student-${s.name.replace(/\s/g, "-")}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                        {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium text-foreground">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground text-xs">{s.course.split(" ").slice(0, 4).join(" ")}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="text-xs text-foreground font-medium w-8 text-right">{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right text-xs text-muted-foreground">{s.lastActive}</td>
                  <td className="px-6 py-4 text-center">
                    <Badge className={`text-xs ${
                      s.status === "completed" ? "bg-primary/10 text-primary" :
                      s.status === "active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {s.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

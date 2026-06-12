import { useParams, Link } from "wouter";
import { Award, Download, ArrowLeft, GraduationCap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/courses";
import { useAuthStore } from "@/lib/auth";

export default function Certificate() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();
  const course = courses.find((c) => c.id === id);

  if (!course || !user) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Certificate not found</h2>
        <Link href="/dashboard"><Button variant="outline">Back to Dashboard</Button></Link>
      </div>
    );
  }

  const completionDate = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  function handlePrint() {
    window.print();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <Link href="/dashboard">
          <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
        </Link>
        <Button onClick={handlePrint} className="gap-2" data-testid="button-download-certificate">
          <Download className="w-4 h-4" /> Download Certificate
        </Button>
      </div>

      {/* Certificate */}
      <div
        data-testid="certificate-card"
        className="relative bg-card border-4 border-primary/30 rounded-3xl p-12 text-center shadow-2xl overflow-hidden"
        style={{ minHeight: "500px" }}
      >
        {/* Decorative corners */}
        <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-primary/30 rounded-tl-2xl" />
        <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-primary/30 rounded-tr-2xl" />
        <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-primary/30 rounded-bl-2xl" />
        <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-primary/30 rounded-br-2xl" />

        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "radial-gradient(circle at 20px 20px, hsl(var(--primary)) 2px, transparent 0)",
          backgroundSize: "40px 40px"
        }} />

        <div className="relative">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">EduVerse</span>
          </div>

          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-semibold mb-4">
            Certificate of Completion
          </p>

          <div className="w-24 h-0.5 bg-primary/30 mx-auto mb-8" />

          <p className="text-base text-muted-foreground mb-2">This certifies that</p>

          <h1 className="text-4xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
            {user.name}
          </h1>

          <p className="text-base text-muted-foreground mb-2">has successfully completed</p>

          <h2 className="text-2xl font-bold text-primary mb-2 max-w-xl mx-auto leading-tight">
            {course.title}
          </h2>

          <p className="text-sm text-muted-foreground mb-8">
            {course.category} • {course.level} • {course.duration} • {course.totalLessons} lessons
          </p>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>

          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="w-32 h-0.5 bg-border mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="text-sm font-medium text-foreground">{completionDate}</p>
            </div>

            <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
              <Award className="w-8 h-8 text-primary" />
            </div>

            <div className="text-center">
              <div className="w-32 h-0.5 bg-border mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Instructor</p>
              <p className="text-sm font-medium text-foreground">{course.instructor.name}</p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground/50 mt-10">
            Certificate ID: EDUV-{course.id.toUpperCase()}-{user.id.toUpperCase()}-{Date.now().toString().slice(-6)}
          </p>
        </div>
      </div>
    </div>
  );
}

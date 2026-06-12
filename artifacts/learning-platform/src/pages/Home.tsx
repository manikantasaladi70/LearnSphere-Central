import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Star, Zap, Award, TrendingUp, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/data/courses";

const CATEGORIES = ["All", "Web Development", "React", "JavaScript", "Python", "Data Structures", "Machine Learning", "SQL", "UI/UX", "Git"];

const STATS = [
  { value: "89K+", label: "Active Students", icon: <Users className="w-5 h-5" /> },
  { value: "10", label: "Expert Courses", icon: <BookOpen className="w-5 h-5" /> },
  { value: "4.8", label: "Average Rating", icon: <Star className="w-5 h-5" /> },
  { value: "100%", label: "Free Forever", icon: <Award className="w-5 h-5" /> },
];

const FEATURES = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Learn at Your Pace",
    desc: "Access course content anytime, anywhere. Your progress is saved automatically.",
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: "Earn Certificates",
    desc: "Complete courses and earn shareable certificates to showcase your skills.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Track Progress",
    desc: "Visual dashboards show your learning streaks, completions, and milestones.",
  },
];

const TESTIMONIALS = [
  { name: "Maria G.", course: "Complete Web Dev Bootcamp", rating: 5, text: "This course changed my career. The content is incredibly thorough and well-structured." },
  { name: "James T.", course: "React - Complete Guide", rating: 5, text: "Best React course on the internet. The hooks section alone is worth it." },
  { name: "Priya S.", course: "Python for Everybody", rating: 5, text: "Perfect for beginners. I went from zero coding knowledge to building real apps in weeks." },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [animatedStats, setAnimatedStats] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedStats(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const featured = courses.slice(0, 6);
  const filtered = activeCategory === "All" ? featured : courses.filter((c) => c.category === activeCategory).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-sidebar py-20 px-6">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%), radial-gradient(circle at 75px 75px, white 2%, transparent 0%)",
            backgroundSize: "100px 100px"
          }} />
        </div>
        <div className="max-w-5xl mx-auto relative">
          <div className="text-center">
            <Badge className="mb-6 bg-sidebar-primary/20 text-sidebar-primary border-sidebar-primary/30 text-xs uppercase tracking-widest">
              Free. Open. Unlimited.
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-sidebar-foreground leading-tight mb-6">
              Master Tech Skills
              <br />
              <span className="text-sidebar-primary">Without Limits</span>
            </h1>
            <p className="text-lg text-sidebar-foreground/70 max-w-2xl mx-auto mb-10">
              Expert-crafted courses in web development, React, Python, AI, and more — completely free, forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/courses">
                <Button size="lg" className="gap-2 text-base" data-testid="button-browse-courses">
                  Browse Courses <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="gap-2 text-base border-sidebar-foreground/20 text-sidebar-foreground hover:bg-sidebar-accent" data-testid="button-try-demo">
                  Try Demo Account
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`bg-sidebar-accent border border-sidebar-border rounded-xl p-5 text-center transition-all duration-500 ${animatedStats ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-sidebar-primary flex justify-center mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-sidebar-foreground">{stat.value}</div>
                <div className="text-xs text-sidebar-foreground/50 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category filter + Courses */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Featured Courses</h2>
              <p className="text-muted-foreground text-sm mt-1">Handpicked courses to start your journey</p>
            </div>
            <Link href="/courses">
              <Button variant="outline" size="sm" className="gap-1 text-xs">
                View all <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((course, i) => (
              <div
                key={course.id}
                className="opacity-0 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: "forwards" }}
              >
                <CourseCard course={course} />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No courses found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-2">Why EduVerse?</h2>
            <p className="text-muted-foreground">Built for learners who take their growth seriously.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-card border border-card-border rounded-xl p-6">
                <div className="text-primary mb-4">{f.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-2">What Learners Say</h2>
            <p className="text-muted-foreground">Thousands of students have transformed their careers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-card border border-card-border rounded-xl p-6">
                <div className="flex mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.course}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-sidebar">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-sidebar-foreground mb-4">Ready to start learning?</h2>
          <p className="text-sidebar-foreground/60 mb-8">Create a free account and start your first course today.</p>
          <Link href="/login">
            <Button size="lg" className="gap-2" data-testid="button-cta-signup">
              Get started for free <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

import { useParams, useLocation, Link } from "wouter";
import { useState } from "react";
import {
  Star, Users, Clock, BookOpen, CheckCircle, Lock, Play, FileText, HelpCircle,
  PenLine, Bookmark, BookmarkCheck, ArrowLeft, ChevronDown, ChevronUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { courses } from "@/data/courses";
import { CourseCard } from "@/components/CourseCard";
import { isEnrolled, enroll, isBookmarked, toggleBookmark } from "@/lib/storage";
import { useAuthStore } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const LESSON_ICONS: Record<string, React.ReactNode> = {
  video: <Play className="w-3.5 h-3.5" />,
  reading: <FileText className="w-3.5 h-3.5" />,
  quiz: <HelpCircle className="w-3.5 h-3.5" />,
  assignment: <PenLine className="w-3.5 h-3.5" />,
};

const REVIEWS = [
  { name: "Jake R.", rating: 5, date: "2 weeks ago", text: "Extremely detailed and well-paced. The instructor explains complex topics in a way that is easy to understand." },
  { name: "Aisha M.", rating: 5, date: "1 month ago", text: "Best course on the platform. I've tried several and this one stands out for its quality and depth." },
  { name: "Tyler B.", rating: 4, date: "1 month ago", text: "Great content overall. Some sections could be more concise but the depth is appreciated." },
  { name: "Soo Y.", rating: 5, date: "2 months ago", text: "Life-changing. I landed my first developer job after completing this course." },
];

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { user } = useAuthStore();
  const { toast } = useToast();
  const course = courses.find((c) => c.id === id);
  const [enrolled, setEnrolled] = useState(id ? isEnrolled(id) : false);
  const [bookmarked, setBookmarked] = useState(id ? isBookmarked(id) : false);
  const [openModules, setOpenModules] = useState<string[]>(course?.modules[0] ? [course.modules[0].id] : []);

  if (!course) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Course not found</h2>
        <Link href="/courses"><Button variant="outline">Back to courses</Button></Link>
      </div>
    );
  }

  function handleEnroll() {
    if (!user) {
      setLocation(`/login`);
      return;
    }
    if (!enrolled) {
      const firstLesson = course!.modules[0]?.lessons[0];
      enroll(course!.id, firstLesson?.id);
      setEnrolled(true);
      toast({ title: "Enrolled!", description: `You are now enrolled in ${course!.title}` });
      if (firstLesson) {
        setTimeout(() => setLocation(`/learn/${course!.id}/${firstLesson.id}`), 800);
      }
    } else {
      const firstLesson = course!.modules[0]?.lessons[0];
      if (firstLesson) setLocation(`/learn/${course!.id}/${firstLesson.id}`);
    }
  }

  function handleBookmark() {
    if (!user) { setLocation("/login"); return; }
    const result = toggleBookmark(course!.id);
    setBookmarked(result);
    toast({ title: result ? "Bookmarked!" : "Removed bookmark", description: result ? "Course saved to your bookmarks." : "Course removed from bookmarks." });
  }

  function toggleModule(moduleId: string) {
    setOpenModules((prev) => prev.includes(moduleId) ? prev.filter((m) => m !== moduleId) : [...prev, moduleId]);
  }

  const related = courses.filter((c) => c.id !== course.id && (c.category === course.category || c.level === course.level)).slice(0, 3);
  const totalModuleLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Back */}
      <Link href="/courses">
        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors" data-testid="link-back-courses">
          <ArrowLeft className="w-4 h-4" /> Back to courses
        </button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2">
          {/* Hero image */}
          <div className="relative rounded-2xl overflow-hidden aspect-video mb-6 shadow-lg">
            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <Badge className="bg-primary text-primary-foreground mb-2">{course.category}</Badge>
              <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight max-w-lg">{course.title}</h1>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-4 text-sm mb-6 pb-6 border-b border-border">
            <span className="flex items-center gap-1.5 text-foreground">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <strong>{course.rating}</strong>
              <span className="text-muted-foreground">({course.reviewCount.toLocaleString()} reviews)</span>
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Users className="w-4 h-4" /> {course.enrolled.toLocaleString()} students
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-4 h-4" /> {course.duration}
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <BookOpen className="w-4 h-4" /> {course.totalLessons} lessons
            </span>
            <Badge variant="outline" className="capitalize">{course.level}</Badge>
          </div>

          <Tabs defaultValue="overview">
            <TabsList className="mb-6">
              <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="curriculum" data-testid="tab-curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="instructor" data-testid="tab-instructor">Instructor</TabsTrigger>
              <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="prose prose-sm max-w-none text-foreground">
                <p className="text-muted-foreground leading-relaxed mb-4">{course.longDescription}</p>
                <h3 className="font-semibold text-foreground mb-3">What you will learn</h3>
                <ul className="space-y-2">
                  {course.tags.map((tag) => (
                    <li key={tag} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {tag} fundamentals and advanced concepts
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="curriculum">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground mb-4">
                  {course.modules.length} sections • {totalModuleLessons} lectures shown ({course.totalLessons} total in course)
                </p>
                {course.modules.map((module) => {
                  const open = openModules.includes(module.id);
                  return (
                    <div key={module.id} className="border border-border rounded-xl overflow-hidden">
                      <button
                        onClick={() => toggleModule(module.id)}
                        className="w-full flex items-center justify-between px-5 py-4 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
                        data-testid={`module-toggle-${module.id}`}
                      >
                        <div>
                          <span className="font-semibold text-sm text-foreground">{module.title}</span>
                          <span className="text-xs text-muted-foreground ml-2">{module.lessons.length} lessons</span>
                        </div>
                        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                      </button>
                      {open && (
                        <div className="divide-y divide-border">
                          {module.lessons.map((lesson) => (
                            <div key={lesson.id} className="flex items-center gap-3 px-5 py-3 hover:bg-muted/20 transition-colors">
                              <span className="text-muted-foreground shrink-0">{LESSON_ICONS[lesson.type] || <BookOpen className="w-3.5 h-3.5" />}</span>
                              <span className="flex-1 text-sm text-foreground">{lesson.title}</span>
                              <span className="text-xs text-muted-foreground shrink-0">{lesson.duration}</span>
                              {enrolled ? (
                                <Link href={`/learn/${course.id}/${lesson.id}`}>
                                  <span className="text-xs text-primary hover:underline cursor-pointer">Watch</span>
                                </Link>
                              ) : (
                                <Lock className="w-3.5 h-3.5 text-muted-foreground/40 shrink-0" />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="instructor">
              <div className="flex items-start gap-5">
                <Avatar className="w-16 h-16 shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                    {course.instructor.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{course.instructor.name}</h3>
                  <p className="text-sm text-primary mb-3">{course.instructor.title}</p>
                  <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{course.rating} rating</span>
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" />{course.enrolled.toLocaleString()} students</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" />1 course</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    An expert instructor with deep knowledge in {course.category}. Known for clear explanations and practical examples that bridge theory and real-world application.
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="space-y-5">
                {REVIEWS.map((review) => (
                  <div key={review.name} className="border border-border rounded-xl p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <Avatar className="w-9 h-9">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs font-bold">
                          {review.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-foreground">{review.name}</span>
                          <span className="text-xs text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex mt-0.5">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Related courses */}
          {related.length > 0 && (
            <div className="mt-12">
              <h3 className="text-lg font-bold text-foreground mb-5">Related Courses</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((c) => <CourseCard key={c.id} course={c} compact />)}
              </div>
            </div>
          )}
        </div>

        {/* Sticky sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 bg-card border border-card-border rounded-2xl p-6 shadow-sm">
            <div className="text-3xl font-bold text-foreground mb-1">
              {course.price === 0 ? "Free" : `$${course.price}`}
            </div>
            {course.price === 0 && <p className="text-sm text-muted-foreground mb-5">No payment required</p>}

            <Button
              className="w-full mb-3"
              size="lg"
              onClick={handleEnroll}
              data-testid="button-enroll"
            >
              {enrolled ? "Continue Learning" : "Enroll Now — Free"}
            </Button>

            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={handleBookmark}
              data-testid="button-bookmark"
            >
              {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              {bookmarked ? "Bookmarked" : "Save for later"}
            </Button>

            <div className="mt-6 pt-5 border-t border-border space-y-3">
              {[
                { icon: <Clock className="w-4 h-4" />, label: "Duration", value: course.duration },
                { icon: <BookOpen className="w-4 h-4" />, label: "Lessons", value: `${course.totalLessons} lessons` },
                { icon: <Users className="w-4 h-4" />, label: "Enrolled", value: course.enrolled.toLocaleString() },
                { icon: <Star className="w-4 h-4" />, label: "Rating", value: `${course.rating}/5.0` },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    {item.icon} {item.label}
                  </span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">Full lifetime access • Certificate of completion</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

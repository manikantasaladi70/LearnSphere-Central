import { Link } from "wouter";
import { Bookmark, BookmarkCheck, Star, Users, Clock, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Course } from "@/data/courses";
import { toggleBookmark, isBookmarked } from "@/lib/storage";
import { useState } from "react";

interface CourseCardProps {
  course: Course;
  showProgress?: number;
  compact?: boolean;
}

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Advanced: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
};

export function CourseCard({ course, showProgress, compact = false }: CourseCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked(course.id));

  function handleBookmark(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const result = toggleBookmark(course.id);
    setBookmarked(result);
  }

  return (
    <Link href={`/courses/${course.id}`}>
      <div
        data-testid={`card-course-${course.id}`}
        className="group bg-card border border-card-border rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col h-full"
      >
        <div className="relative overflow-hidden aspect-video">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&q=80`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <button
            onClick={handleBookmark}
            data-testid={`button-bookmark-${course.id}`}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 dark:bg-gray-900/90 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900 transition-colors shadow"
          >
            {bookmarked ? <BookmarkCheck className="w-4 h-4 text-primary" /> : <Bookmark className="w-4 h-4" />}
          </button>
          <div className="absolute bottom-2 left-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${LEVEL_COLORS[course.level]}`}>
              {course.level}
            </span>
          </div>
        </div>

        <div className="flex flex-col flex-1 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="text-xs font-medium">
              {course.category}
            </Badge>
            {course.price === 0 && (
              <Badge className="text-xs bg-primary/10 text-primary border-primary/20">Free</Badge>
            )}
          </div>

          <h3 className="font-semibold text-foreground leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>

          {!compact && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {course.description}
            </p>
          )}

          <p className="text-xs text-muted-foreground mb-3">By {course.instructor.name}</p>

          <div className="flex items-center gap-1 mb-3">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-foreground">{course.rating}</span>
            <span className="text-xs text-muted-foreground">({course.reviewCount.toLocaleString()})</span>
          </div>

          {showProgress !== undefined && (
            <div className="mb-3">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{showProgress}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${showProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-auto pt-3 border-t border-border">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {course.enrolled.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-3 h-3" />
              {course.totalLessons} lessons
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="bg-card border border-card-border rounded-xl overflow-hidden animate-pulse">
      <div className="aspect-video bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-muted rounded w-1/3" />
        <div className="h-5 bg-muted rounded w-4/5" />
        <div className="h-4 bg-muted rounded w-2/3" />
        <div className="h-4 bg-muted rounded w-1/2" />
      </div>
    </div>
  );
}

export function EnrolledCourseCard({ course, progress }: { course: Course; progress: number }) {
  const enrollment = { progress };
  return (
    <div className="bg-card border border-card-border rounded-xl overflow-hidden flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-2 left-2 right-2">
          <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h4 className="font-semibold text-sm text-foreground mb-1 line-clamp-2">{course.title}</h4>
        <p className="text-xs text-muted-foreground mb-3">{progress}% complete</p>
        <div className="mt-auto">
          <Link href={course.modules[0]?.lessons[0] ? `/learn/${course.id}/${course.modules[0].lessons[0].id}` : `/courses/${course.id}`}>
            <Button size="sm" className="w-full" data-testid={`button-continue-${course.id}`}>
              {progress === 0 ? "Start Learning" : "Continue"}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

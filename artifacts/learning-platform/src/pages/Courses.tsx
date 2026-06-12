import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CourseCard, CourseCardSkeleton } from "@/components/CourseCard";
import { courses } from "@/data/courses";

const CATEGORIES = ["All", "Web Development", "React", "JavaScript", "Python", "Data Structures", "Machine Learning", "SQL", "UI/UX", "Git"];
const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const SORT_OPTIONS = [
  { value: "popular", label: "Most Popular" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest" },
  { value: "duration", label: "Shortest First" },
];

export default function Courses() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] || "");
  const initialQ = params.get("q") || "";

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All Levels");
  const [sort, setSort] = useState("popular");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (initialQ) setQuery(initialQ);
  }, [initialQ]);

  let filtered = courses.filter((c) => {
    const q = query.toLowerCase();
    const matchQ = !q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.tags.some((t) => t.toLowerCase().includes(q)) || c.category.toLowerCase().includes(q);
    const matchCat = category === "All" || c.category === category;
    const matchLevel = level === "All Levels" || c.level === level;
    return matchQ && matchCat && matchLevel;
  });

  if (sort === "popular") filtered = [...filtered].sort((a, b) => b.enrolled - a.enrolled);
  else if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sort === "duration") filtered = [...filtered].sort((a, b) => parseInt(a.duration) - parseInt(b.duration));

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setLevel("All Levels");
    setSort("popular");
  }

  const hasFilters = query || category !== "All" || level !== "All Levels";

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-1">Explore Courses</h1>
        <p className="text-muted-foreground">{courses.length} free courses to advance your skills</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search courses, topics, technologies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
            data-testid="input-course-search"
          />
        </div>
        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger className="w-full sm:w-40" data-testid="select-level">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LEVELS.map((l) => (
              <SelectItem key={l} value={l}>{l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-full sm:w-44" data-testid="select-sort">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasFilters && (
          <Button variant="ghost" size="icon" onClick={clearFilters} data-testid="button-clear-filters">
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            data-testid={`tab-category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
              category === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground mb-6">
        Showing <strong className="text-foreground">{filtered.length}</strong> {filtered.length === 1 ? "course" : "courses"}
        {query && <> for <strong className="text-foreground">"{query}"</strong></>}
      </p>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => <CourseCardSkeleton key={i} />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <SlidersHorizontal className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No courses found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or filters.</p>
          <Button variant="outline" onClick={clearFilters}>Clear filters</Button>
        </div>
      )}
    </div>
  );
}

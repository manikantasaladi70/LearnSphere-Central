import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ChevronRight, ChevronLeft, Plus, Trash2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const STEPS = ["Basic Info", "Curriculum", "Publish"];

interface LessonDraft {
  id: string;
  title: string;
  type: string;
  duration: string;
  videoUrl: string;
}

interface ModuleDraft {
  id: string;
  title: string;
  lessons: LessonDraft[];
}

export default function CreateCourse() {
  const { user } = useAuthStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(0);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [duration, setDuration] = useState("");
  const [modules, setModules] = useState<ModuleDraft[]>([
    { id: "m1", title: "Module 1: Introduction", lessons: [{ id: "l1", title: "Welcome", type: "video", duration: "5:00", videoUrl: "" }] }
  ]);
  const [published, setPublished] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "instructor") {
      setLocation("/login");
    }
  }, [user, setLocation]);

  function addModule() {
    const id = `m${Date.now()}`;
    setModules([...modules, { id, title: `Module ${modules.length + 1}`, lessons: [] }]);
  }

  function removeModule(moduleId: string) {
    setModules(modules.filter((m) => m.id !== moduleId));
  }

  function updateModule(moduleId: string, title: string) {
    setModules(modules.map((m) => m.id === moduleId ? { ...m, title } : m));
  }

  function addLesson(moduleId: string) {
    const id = `l${Date.now()}`;
    setModules(modules.map((m) =>
      m.id === moduleId
        ? { ...m, lessons: [...m.lessons, { id, title: "New Lesson", type: "video", duration: "10:00", videoUrl: "" }] }
        : m
    ));
  }

  function updateLesson(moduleId: string, lessonId: string, field: string, value: string) {
    setModules(modules.map((m) =>
      m.id === moduleId
        ? { ...m, lessons: m.lessons.map((l) => l.id === lessonId ? { ...l, [field]: value } : l) }
        : m
    ));
  }

  function removeLesson(moduleId: string, lessonId: string) {
    setModules(modules.map((m) =>
      m.id === moduleId ? { ...m, lessons: m.lessons.filter((l) => l.id !== lessonId) } : m
    ));
  }

  function handlePublish() {
    setPublished(true);
    toast({ title: "Course published!", description: "Your course is now live on EduVerse." });
    setTimeout(() => setLocation("/instructor"), 1500);
  }

  function canNext() {
    if (step === 0) return title.trim() && description.trim() && category && level;
    if (step === 1) return modules.length > 0 && modules.every((m) => m.title.trim() && m.lessons.length > 0);
    return true;
  }

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-foreground mb-2">Create a Course</h1>
      <p className="text-muted-foreground mb-8">Share your knowledge with thousands of learners.</p>

      {/* Stepper */}
      <div className="flex items-center gap-0 mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                i < step ? "bg-primary text-primary-foreground" :
                i === step ? "bg-primary text-primary-foreground" :
                "bg-muted text-muted-foreground"
              }`}>
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-sm font-medium ${i === step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-0.5 w-16 mx-3 rounded-full transition-colors ${i < step ? "bg-primary" : "bg-muted"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Basic Info */}
      {step === 0 && (
        <div className="space-y-5">
          <div>
            <Label htmlFor="course-title">Course Title</Label>
            <Input id="course-title" className="mt-1" placeholder="e.g., Complete Web Development Bootcamp" value={title} onChange={(e) => setTitle(e.target.value)} data-testid="input-course-title" />
          </div>
          <div>
            <Label htmlFor="course-desc">Description</Label>
            <textarea
              id="course-desc"
              className="mt-1 w-full h-32 p-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              placeholder="What will students learn?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              data-testid="textarea-course-description"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="mt-1" data-testid="select-category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {["Web Development", "React", "JavaScript", "Python", "Data Structures", "Machine Learning", "SQL", "UI/UX", "Git"].map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Level</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger className="mt-1" data-testid="select-level">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  {["Beginner", "Intermediate", "Advanced"].map((l) => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="course-duration">Estimated Duration</Label>
              <Input id="course-duration" className="mt-1" placeholder="e.g., 20h" value={duration} onChange={(e) => setDuration(e.target.value)} data-testid="input-duration" />
            </div>
            <div>
              <Label htmlFor="course-thumbnail">Thumbnail URL</Label>
              <Input id="course-thumbnail" className="mt-1" placeholder="https://images.unsplash.com/..." value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} data-testid="input-thumbnail" />
            </div>
          </div>
          {thumbnail && (
            <div className="aspect-video w-48 rounded-xl overflow-hidden border border-border">
              <img src={thumbnail} alt="preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      )}

      {/* Step 2: Curriculum */}
      {step === 1 && (
        <div className="space-y-4">
          {modules.map((module, mi) => (
            <div key={module.id} className="bg-card border border-card-border rounded-xl overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-muted/20">
                <Input
                  value={module.title}
                  onChange={(e) => updateModule(module.id, e.target.value)}
                  className="flex-1 h-8 text-sm font-semibold border-0 bg-transparent focus-visible:ring-0 px-0"
                  placeholder="Module title"
                  data-testid={`input-module-title-${mi}`}
                />
                <button onClick={() => removeModule(module.id)} className="text-muted-foreground hover:text-destructive transition-colors" data-testid={`button-remove-module-${mi}`}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-border">
                {module.lessons.map((lesson, li) => (
                  <div key={lesson.id} className="px-5 py-3 flex flex-wrap items-center gap-3">
                    <Input
                      value={lesson.title}
                      onChange={(e) => updateLesson(module.id, lesson.id, "title", e.target.value)}
                      className="h-7 text-xs flex-1 min-w-32"
                      placeholder="Lesson title"
                      data-testid={`input-lesson-title-${mi}-${li}`}
                    />
                    <Select value={lesson.type} onValueChange={(v) => updateLesson(module.id, lesson.id, "type", v)}>
                      <SelectTrigger className="h-7 text-xs w-28">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["video", "reading", "quiz", "assignment"].map((t) => (
                          <SelectItem key={t} value={t} className="text-xs capitalize">{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      value={lesson.duration}
                      onChange={(e) => updateLesson(module.id, lesson.id, "duration", e.target.value)}
                      className="h-7 text-xs w-20"
                      placeholder="10:00"
                      data-testid={`input-lesson-duration-${mi}-${li}`}
                    />
                    <button onClick={() => removeLesson(module.id, lesson.id)} className="text-muted-foreground hover:text-destructive transition-colors" data-testid={`button-remove-lesson-${mi}-${li}`}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="px-5 py-3 border-t border-border">
                <button
                  onClick={() => addLesson(module.id)}
                  className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                  data-testid={`button-add-lesson-${mi}`}
                >
                  <Plus className="w-3.5 h-3.5" /> Add Lesson
                </button>
              </div>
            </div>
          ))}

          <Button variant="outline" onClick={addModule} className="w-full gap-2" data-testid="button-add-module">
            <Plus className="w-4 h-4" /> Add Module
          </Button>
        </div>
      )}

      {/* Step 3: Publish */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="bg-card border border-card-border rounded-xl p-6">
            <h3 className="font-bold text-foreground mb-4">Course Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Title</span>
                <span className="font-medium text-foreground">{title || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category</span>
                <span className="font-medium text-foreground">{category || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Level</span>
                <span className="font-medium text-foreground">{level || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Modules</span>
                <span className="font-medium text-foreground">{modules.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Lessons</span>
                <span className="font-medium text-foreground">{modules.reduce((acc, m) => acc + m.lessons.length, 0)}</span>
              </div>
            </div>
          </div>

          {published ? (
            <div className="flex items-center gap-3 bg-primary/10 rounded-xl px-5 py-4 text-primary">
              <Check className="w-5 h-5" />
              <span className="font-semibold">Course published! Redirecting to dashboard...</span>
            </div>
          ) : (
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" data-testid="button-save-draft">Save as Draft</Button>
              <Button className="flex-1" onClick={handlePublish} data-testid="button-publish">Publish Course</Button>
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={() => setStep(step - 1)}
          disabled={step === 0}
          className="gap-2"
          data-testid="button-prev-step"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </Button>
        {step < STEPS.length - 1 && (
          <Button
            onClick={() => setStep(step + 1)}
            disabled={!canNext()}
            className="gap-2"
            data-testid="button-next-step"
          >
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

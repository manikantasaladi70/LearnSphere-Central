import { useParams, useLocation, Link } from "wouter";
import { useState } from "react";
import {
  ChevronLeft, ChevronRight, CheckCircle, Circle, Play, FileText,
  HelpCircle, PenLine, Download, ArrowLeft, ChevronDown, ChevronUp, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/courses";
import { quizzes } from "@/data/quizzes";
import { isLessonCompleted, completeLesson, saveQuizResult, getQuizResults } from "@/lib/storage";
import { useAuthStore } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const LESSON_ICONS: Record<string, React.ReactNode> = {
  video: <Play className="w-3.5 h-3.5" />,
  reading: <FileText className="w-3.5 h-3.5" />,
  quiz: <HelpCircle className="w-3.5 h-3.5" />,
  assignment: <PenLine className="w-3.5 h-3.5" />,
};

export default function LessonPlayer() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const [, setLocation] = useLocation();
  const { user } = useAuthStore();
  const { toast } = useToast();

  const course = courses.find((c) => c.id === courseId);
  const allLessons = course?.modules.flatMap((m) => m.lessons) ?? [];
  const lesson = allLessons.find((l) => l.id === lessonId);
  const lessonIndex = allLessons.findIndex((l) => l.id === lessonId);
  const prevLesson = lessonIndex > 0 ? allLessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < allLessons.length - 1 ? allLessons[lessonIndex + 1] : null;

  const [completed, setCompleted] = useState(isLessonCompleted(courseId!, lessonId!));
  const [openModules, setOpenModules] = useState<string[]>(
    course?.modules.filter((m) => m.lessons.some((l) => l.id === lessonId)).map((m) => m.id) ?? []
  );

  // Quiz state
  const quiz = quizzes.find((q) => q.lessonId === lessonId || (lesson?.type === "quiz" && q.courseId === courseId));
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const existingResult = quiz ? getQuizResults()[quiz.id] : null;

  // Assignment state
  const [assignmentText, setAssignmentText] = useState("");
  const [assignmentSubmitted, setAssignmentSubmitted] = useState(false);

  if (!course || !lesson) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-foreground mb-4">Lesson not found</h2>
        <Link href="/courses"><Button variant="outline">Browse Courses</Button></Link>
      </div>
    );
  }

  if (!user) {
    setLocation("/login");
    return null;
  }

  function handleComplete() {
    if (!completed) {
      completeLesson(courseId!, lessonId!, allLessons.length);
      setCompleted(true);
      toast({ title: "Lesson complete!", description: "Your progress has been saved." });
    }
  }

  function handleQuizSubmit() {
    if (!quiz) return;
    let score = 0;
    quiz.questions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) score++;
    });
    setQuizScore(score);
    setQuizSubmitted(true);
    saveQuizResult(quiz.id, score, quiz.questions.length);
    if (score / quiz.questions.length >= 0.7) {
      completeLesson(courseId!, lessonId!, allLessons.length);
      setCompleted(true);
      toast({ title: "Quiz passed!", description: `Score: ${score}/${quiz.questions.length}` });
    } else {
      toast({ title: "Quiz not passed", description: `Score: ${score}/${quiz.questions.length}. You need 70% to pass.`, variant: "destructive" });
    }
  }

  function handleAssignmentSubmit() {
    if (!assignmentText.trim()) return;
    setAssignmentSubmitted(true);
    completeLesson(courseId!, lessonId!, allLessons.length);
    setCompleted(true);
    toast({ title: "Assignment submitted!", description: "Your submission has been recorded." });
  }

  function toggleModule(moduleId: string) {
    setOpenModules((prev) => prev.includes(moduleId) ? prev.filter((m) => m !== moduleId) : [...prev, moduleId]);
  }

  const progress = Math.round(
    (allLessons.filter((l) => isLessonCompleted(courseId!, l.id)).length / allLessons.length) * 100
  );

  return (
    <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden">
      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-6">
          {/* Back */}
          <Link href={`/courses/${courseId}`}>
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-5 transition-colors" data-testid="link-back-course">
              <ArrowLeft className="w-4 h-4" /> {course.title}
            </button>
          </Link>

          <h1 className="text-2xl font-bold text-foreground mb-2">{lesson.title}</h1>
          <p className="text-muted-foreground text-sm mb-6">{lesson.description}</p>

          {/* Video */}
          {lesson.type === "video" && lesson.videoUrl && (
            <div className="aspect-video bg-black rounded-xl overflow-hidden mb-6 shadow-lg">
              <iframe
                src={`https://www.youtube.com/embed/${lesson.videoUrl}?rel=0`}
                title={lesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}

          {/* Reading */}
          {lesson.type === "reading" && (
            <div className="bg-card border border-card-border rounded-xl p-8 mb-6 prose prose-sm max-w-none">
              <p className="text-muted-foreground leading-relaxed">{lesson.description}</p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                This reading material covers the key concepts introduced in this section. Take notes as you go through the content, and pay attention to the practical examples provided.
              </p>
            </div>
          )}

          {/* Quiz */}
          {lesson.type === "quiz" && (
            <div className="mb-6">
              {quiz ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-bold text-foreground">{quiz.title}</h2>
                    {existingResult && (
                      <span className="text-xs text-muted-foreground">
                        Previous: {existingResult.score}/{quiz.questions.length} ({existingResult.attempts} attempt{existingResult.attempts !== 1 ? "s" : ""})
                      </span>
                    )}
                  </div>

                  {quiz.questions.map((q, qi) => (
                    <div key={q.id} className="bg-card border border-card-border rounded-xl p-5">
                      <p className="font-semibold text-foreground mb-4 text-sm">{qi + 1}. {q.question}</p>
                      <div className="space-y-2">
                        {q.options.map((opt, oi) => {
                          const selected = quizAnswers[q.id] === oi;
                          const isCorrect = oi === q.correctIndex;
                          let cls = "border border-border text-foreground hover:border-primary/40";
                          if (quizSubmitted) {
                            if (isCorrect) cls = "border-2 border-primary bg-primary/10 text-primary";
                            else if (selected && !isCorrect) cls = "border-2 border-destructive bg-destructive/10 text-destructive";
                            else cls = "border border-border text-muted-foreground";
                          } else if (selected) {
                            cls = "border-2 border-primary bg-primary/10 text-primary";
                          }
                          return (
                            <button
                              key={oi}
                              disabled={quizSubmitted}
                              onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [q.id]: oi })}
                              className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-colors ${cls}`}
                              data-testid={`quiz-option-${q.id}-${oi}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizSubmitted && (
                        <p className="mt-3 text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2">
                          <strong>Explanation:</strong> {q.explanation}
                        </p>
                      )}
                    </div>
                  ))}

                  {!quizSubmitted ? (
                    <Button
                      onClick={handleQuizSubmit}
                      disabled={Object.keys(quizAnswers).length < quiz.questions.length}
                      data-testid="button-submit-quiz"
                    >
                      Submit Quiz
                    </Button>
                  ) : (
                    <div className="bg-card border border-card-border rounded-xl p-5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-foreground text-lg">{quizScore}/{quiz.questions.length} correct</p>
                        <p className="text-sm text-muted-foreground">{quizScore / quiz.questions.length >= 0.7 ? "Passed!" : "Keep practicing."}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); }}
                        data-testid="button-retry-quiz"
                      >
                        Retry
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-card border border-card-border rounded-xl p-8 text-center text-muted-foreground">
                  <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Quiz content is being prepared.</p>
                </div>
              )}
            </div>
          )}

          {/* Assignment */}
          {lesson.type === "assignment" && (
            <div className="bg-card border border-card-border rounded-xl p-6 mb-6">
              <h3 className="font-bold text-foreground mb-3">Assignment</h3>
              <p className="text-sm text-muted-foreground mb-5">{lesson.description}. Complete the task described below and submit your solution.</p>
              <div className="bg-muted rounded-lg p-4 mb-5">
                <p className="text-sm font-medium text-foreground mb-2">Task Description</p>
                <p className="text-sm text-muted-foreground">Apply the concepts from this section by building a small project demonstrating your understanding. Include code examples and explanations in your submission.</p>
              </div>
              {!assignmentSubmitted ? (
                <>
                  <textarea
                    className="w-full h-40 p-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Write your solution here..."
                    value={assignmentText}
                    onChange={(e) => setAssignmentText(e.target.value)}
                    data-testid="textarea-assignment"
                  />
                  <Button
                    className="mt-3"
                    onClick={handleAssignmentSubmit}
                    disabled={!assignmentText.trim()}
                    data-testid="button-submit-assignment"
                  >
                    Submit Assignment
                  </Button>
                </>
              ) : (
                <div className="flex items-center gap-3 bg-primary/10 rounded-lg px-4 py-3 text-primary">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Assignment submitted successfully!</span>
                </div>
              )}
            </div>
          )}

          {/* Resources */}
          {lesson.resources && lesson.resources.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Downloadable Resources</h3>
              <div className="space-y-2">
                {lesson.resources.map((r) => (
                  <a
                    key={r.name}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-muted/30 transition-colors text-sm text-foreground"
                    data-testid={`link-resource-${r.name}`}
                  >
                    <Download className="w-4 h-4 text-muted-foreground" />
                    {r.name}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Navigation + complete */}
          <div className="flex items-center justify-between pt-6 border-t border-border mt-6">
            <Button
              variant="outline"
              disabled={!prevLesson}
              onClick={() => prevLesson && setLocation(`/learn/${courseId}/${prevLesson.id}`)}
              className="gap-2"
              data-testid="button-prev-lesson"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </Button>

            <Button
              variant={completed ? "outline" : "default"}
              onClick={handleComplete}
              className="gap-2"
              data-testid="button-mark-complete"
            >
              {completed ? (
                <><CheckCircle className="w-4 h-4 text-primary" /> Completed</>
              ) : (
                <>Mark Complete</>
              )}
            </Button>

            <Button
              disabled={!nextLesson}
              onClick={() => nextLesson && setLocation(`/learn/${courseId}/${nextLesson.id}`)}
              className="gap-2"
              data-testid="button-next-lesson"
            >
              Next <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right sidebar */}
      <div className="hidden lg:flex w-72 flex-col border-l border-border bg-card overflow-y-auto">
        <div className="p-4 border-b border-border">
          <p className="font-semibold text-xs text-muted-foreground uppercase tracking-wide mb-2">Course Progress</p>
          <div className="h-2 bg-muted rounded-full overflow-hidden mb-1">
            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-muted-foreground">{progress}% complete</p>
        </div>

        <div className="flex-1 py-2">
          {course.modules.map((module) => {
            const open = openModules.includes(module.id);
            return (
              <div key={module.id}>
                <button
                  onClick={() => toggleModule(module.id)}
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-muted/30 transition-colors text-left"
                >
                  <span className="text-xs font-semibold text-foreground">{module.title}</span>
                  {open ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
                </button>
                {open && module.lessons.map((l) => {
                  const done = isLessonCompleted(courseId!, l.id);
                  const active = l.id === lessonId;
                  return (
                    <Link key={l.id} href={`/learn/${courseId}/${l.id}`}>
                      <div
                        data-testid={`sidebar-lesson-${l.id}`}
                        className={`flex items-center gap-2.5 px-4 py-2 cursor-pointer transition-colors text-xs ${
                          active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
                        }`}
                      >
                        {done ? (
                          <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span className={`flex-1 line-clamp-2 ${active ? "font-medium" : ""}`}>{l.title}</span>
                        <span className="text-muted-foreground/50 shrink-0">{l.duration}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

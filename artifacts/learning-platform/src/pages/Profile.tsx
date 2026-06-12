import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Camera, Save, Link as LinkIcon, Award, BookOpen, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/lib/auth";
import { getEnrollments, getEarnedCertificates } from "@/lib/storage";
import { courses } from "@/data/courses";
import { useToast } from "@/hooks/use-toast";

const ACHIEVEMENTS = [
  { id: "first-course", label: "First Course", desc: "Enrolled in your first course", icon: "🎯" },
  { id: "completionist", label: "Completionist", desc: "Completed a course with 100%", icon: "🏆" },
  { id: "bookworm", label: "Bookworm", desc: "Saved 3 or more courses", icon: "📚" },
  { id: "quiz-ace", label: "Quiz Ace", desc: "Passed a quiz on the first try", icon: "⚡" },
];

export default function Profile() {
  const { user, login } = useAuthStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [website, setWebsite] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) setLocation("/login");
  }, [user, setLocation]);

  if (!user) return null;

  const enrollments = getEnrollments();
  const certificates = getEarnedCertificates(enrollments);
  const enrolledCourses = courses.filter((c) => enrollments[c.id]);
  const totalProgress = enrolledCourses.length > 0
    ? Math.round(Object.values(enrollments).reduce((acc, e) => acc + e.progress, 0) / enrolledCourses.length)
    : 0;

  function handleSave() {
    setSaving(true);
    setTimeout(() => {
      login({ ...user!, name, bio, email });
      setSaving(false);
      toast({ title: "Profile updated!", description: "Your changes have been saved." });
    }, 600);
  }

  function getInitials(n: string) {
    return n.split(" ").map((x) => x[0]).join("").toUpperCase().slice(0, 2);
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-foreground mb-8">Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: avatar + stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card border border-card-border rounded-xl p-6 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm hover:bg-primary/90 transition-colors">
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <h2 className="font-bold text-foreground text-lg">{user.name}</h2>
            <p className="text-sm text-muted-foreground capitalize mb-3">{user.role}</p>
            <Badge variant="outline" className="text-xs">
              Joined {new Date(user.joined).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </Badge>
          </div>

          <div className="bg-card border border-card-border rounded-xl p-5 space-y-4">
            <h3 className="font-semibold text-sm text-foreground">Learning Stats</h3>
            {[
              { icon: <BookOpen className="w-4 h-4" />, label: "Courses Enrolled", value: enrolledCourses.length },
              { icon: <Award className="w-4 h-4" />, label: "Certificates", value: certificates.length },
              { icon: <Star className="w-4 h-4" />, label: "Avg Progress", value: `${totalProgress}%` },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">{s.icon} {s.label}</span>
                <span className="font-semibold text-foreground">{s.value}</span>
              </div>
            ))}
          </div>

          <div className="bg-card border border-card-border rounded-xl p-5">
            <h3 className="font-semibold text-sm text-foreground mb-4">Achievements</h3>
            <div className="grid grid-cols-2 gap-2">
              {ACHIEVEMENTS.map((a) => (
                <div
                  key={a.id}
                  className={`rounded-lg p-3 border text-center transition-colors ${
                    enrolledCourses.length > 0
                      ? "border-primary/20 bg-primary/5"
                      : "border-border bg-muted/30 opacity-50"
                  }`}
                  title={a.desc}
                >
                  <div className="text-xl mb-1">{a.icon}</div>
                  <p className="text-[10px] font-medium text-foreground leading-tight">{a.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: edit form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-card-border rounded-xl p-6">
            <h3 className="font-bold text-foreground mb-5">Edit Profile</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="profile-name">Full Name</Label>
                <Input
                  id="profile-name"
                  className="mt-1"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-testid="input-profile-name"
                />
              </div>
              <div>
                <Label htmlFor="profile-email">Email</Label>
                <Input
                  id="profile-email"
                  type="email"
                  className="mt-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-profile-email"
                />
              </div>
              <div>
                <Label htmlFor="profile-bio">Bio</Label>
                <textarea
                  id="profile-bio"
                  className="mt-1 w-full h-24 p-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder="Tell us about yourself..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  data-testid="textarea-profile-bio"
                />
              </div>
              <div>
                <Label htmlFor="profile-website" className="flex items-center gap-1">
                  <LinkIcon className="w-3.5 h-3.5" /> Website
                </Label>
                <Input
                  id="profile-website"
                  className="mt-1"
                  placeholder="https://yoursite.com"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  data-testid="input-profile-website"
                />
              </div>
              <Button onClick={handleSave} disabled={saving} className="gap-2" data-testid="button-save-profile">
                <Save className="w-4 h-4" />
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>

          {enrolledCourses.length > 0 && (
            <div className="bg-card border border-card-border rounded-xl p-6">
              <h3 className="font-bold text-foreground mb-4">Enrolled Courses</h3>
              <div className="space-y-3">
                {enrolledCourses.map((c) => (
                  <div key={c.id} className="flex items-center gap-3">
                    <img src={c.thumbnail} alt={c.title} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{c.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${enrollments[c.id]?.progress ?? 0}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground shrink-0">{enrollments[c.id]?.progress ?? 0}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

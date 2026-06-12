import { useState } from "react";
import { useLocation } from "wouter";
import { GraduationCap, Eye, EyeOff, BookOpen, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore, mockUsers } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuthStore();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "", role: "student" as "student" | "instructor" });

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const user = mockUsers.find(
      (u) => u.email === loginForm.email && u.password === loginForm.password
    );
    if (user) {
      login(user);
      toast({ title: "Welcome back!", description: `Signed in as ${user.name}` });
      setLocation(user.role === "instructor" ? "/instructor" : "/dashboard");
    } else {
      toast({ title: "Invalid credentials", description: "Please check your email and password.", variant: "destructive" });
    }
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      toast({ title: "Missing fields", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    const newUser = {
      id: `u-${Date.now()}`,
      name: registerForm.name,
      email: registerForm.email,
      role: registerForm.role,
      avatar: null,
      bio: "",
      joined: new Date().toISOString().split("T")[0],
    };
    login(newUser);
    toast({ title: "Account created!", description: `Welcome to EduVerse, ${newUser.name}!` });
    setLocation(newUser.role === "instructor" ? "/instructor" : "/dashboard");
  }

  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex w-1/2 bg-sidebar flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <GraduationCap className="w-8 h-8 text-sidebar-primary" />
          <span className="text-xl font-bold text-sidebar-foreground">EduVerse</span>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-sidebar-foreground mb-4 leading-tight">
            Start your learning journey today
          </h2>
          <p className="text-sidebar-foreground/60 text-base mb-10">
            Join thousands of learners mastering technology skills on EduVerse.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-12">
            {[
              { icon: <Users className="w-5 h-5" />, value: "89K+", label: "Students" },
              { icon: <BookOpen className="w-5 h-5" />, value: "10+", label: "Courses" },
              { icon: <Star className="w-5 h-5" />, value: "4.8", label: "Avg Rating" },
            ].map((stat) => (
              <div key={stat.label} className="bg-sidebar-accent rounded-xl p-4">
                <div className="text-sidebar-primary mb-1">{stat.icon}</div>
                <div className="text-lg font-bold text-sidebar-foreground">{stat.value}</div>
                <div className="text-xs text-sidebar-foreground/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Demo credentials */}
        <div className="bg-sidebar-accent rounded-xl p-5 border border-sidebar-border">
          <p className="text-xs font-semibold text-sidebar-primary mb-3 uppercase tracking-wide">Demo Credentials</p>
          <div className="space-y-2">
            <div className="bg-sidebar/50 rounded-lg p-3">
              <p className="text-xs font-medium text-sidebar-foreground mb-0.5">Student Account</p>
              <p className="text-xs text-sidebar-foreground/60">student@demo.com / demo123</p>
            </div>
            <div className="bg-sidebar/50 rounded-lg p-3">
              <p className="text-xs font-medium text-sidebar-foreground mb-0.5">Instructor Account</p>
              <p className="text-xs text-sidebar-foreground/60">instructor@demo.com / demo123</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <GraduationCap className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">EduVerse</span>
          </div>

          <Tabs defaultValue="login">
            <TabsList className="grid grid-cols-2 w-full mb-6">
              <TabsTrigger value="login" data-testid="tab-login">Sign in</TabsTrigger>
              <TabsTrigger value="register" data-testid="tab-register">Create account</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="mt-1"
                    data-testid="input-login-email"
                  />
                </div>
                <div>
                  <Label htmlFor="login-password">Password</Label>
                  <div className="relative mt-1">
                    <Input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      data-testid="input-login-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="bg-muted rounded-lg p-3 text-xs text-muted-foreground">
                  <strong>Try:</strong> student@demo.com / demo123 or instructor@demo.com / demo123
                </div>

                <Button type="submit" className="w-full" data-testid="button-login-submit">
                  Sign in
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <Label htmlFor="reg-name">Full Name</Label>
                  <Input
                    id="reg-name"
                    placeholder="Your name"
                    value={registerForm.name}
                    onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                    className="mt-1"
                    data-testid="input-register-name"
                  />
                </div>
                <div>
                  <Label htmlFor="reg-email">Email</Label>
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="you@example.com"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                    className="mt-1"
                    data-testid="input-register-email"
                  />
                </div>
                <div>
                  <Label htmlFor="reg-password">Password</Label>
                  <Input
                    id="reg-password"
                    type="password"
                    placeholder="••••••••"
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                    className="mt-1"
                    data-testid="input-register-password"
                  />
                </div>
                <div>
                  <Label>Account type</Label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {(["student", "instructor"] as const).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setRegisterForm({ ...registerForm, role })}
                        className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors capitalize ${
                          registerForm.role === role
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/50"
                        }`}
                        data-testid={`button-role-${role}`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
                <Button type="submit" className="w-full" data-testid="button-register-submit">
                  Create account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

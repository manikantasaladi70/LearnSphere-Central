import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import CourseDetail from "@/pages/CourseDetail";
import LessonPlayer from "@/pages/LessonPlayer";
import StudentDashboard from "@/pages/StudentDashboard";
import InstructorDashboard from "@/pages/InstructorDashboard";
import CreateCourse from "@/pages/CreateCourse";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import Certificate from "@/pages/Certificate";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function LayoutRoutes() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/courses" component={Courses} />
        <Route path="/courses/:id" component={CourseDetail} />
        <Route path="/learn/:courseId/:lessonId" component={LessonPlayer} />
        <Route path="/dashboard" component={StudentDashboard} />
        <Route path="/instructor" component={InstructorDashboard} />
        <Route path="/create-course" component={CreateCourse} />
        <Route path="/profile" component={Profile} />
        <Route path="/certificates/:id" component={Certificate} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function AppContent() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return (
    <WouterRouter base={base}>
      <Switch>
        <Route path="/login" component={Login} />
        <Route>
          <LayoutRoutes />
        </Route>
      </Switch>
    </WouterRouter>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

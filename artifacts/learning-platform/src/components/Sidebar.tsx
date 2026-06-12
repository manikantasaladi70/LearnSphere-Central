import { Link, useLocation } from "wouter";
import {
  Home, BookOpen, LayoutDashboard, PenSquare, User, GraduationCap, BarChart3, Compass, X
} from "lucide-react";
import { useAuthStore } from "@/lib/auth";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  roles?: ("student" | "instructor")[];
  requireAuth?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: <Home className="w-4 h-4" /> },
  { href: "/courses", label: "Explore Courses", icon: <Compass className="w-4 h-4" /> },
  { href: "/dashboard", label: "My Learning", icon: <LayoutDashboard className="w-4 h-4" />, roles: ["student"], requireAuth: true },
  { href: "/instructor", label: "Instructor Hub", icon: <BarChart3 className="w-4 h-4" />, roles: ["instructor"], requireAuth: true },
  { href: "/create-course", label: "Create Course", icon: <PenSquare className="w-4 h-4" />, roles: ["instructor"], requireAuth: true },
  { href: "/profile", label: "Profile", icon: <User className="w-4 h-4" />, requireAuth: true },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const [location] = useLocation();
  const { user } = useAuthStore();

  const visibleItems = NAV_ITEMS.filter((item) => {
    if (item.requireAuth && !user) return false;
    if (item.roles && user && !item.roles.includes(user.role)) return false;
    return true;
  });

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50 flex flex-col
          bg-sidebar text-sidebar-foreground border-r border-sidebar-border
          transition-all duration-300 ease-in-out
          ${open ? "w-60" : "w-0 lg:w-16"}
          overflow-hidden
        `}
      >
        {/* Logo */}
        <div className="h-14 flex items-center px-4 border-b border-sidebar-border shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <GraduationCap className="w-6 h-6 text-sidebar-primary shrink-0" />
            <span className={`font-bold text-sm text-sidebar-foreground whitespace-nowrap transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0 lg:opacity-0"}`}>
              EduVerse
            </span>
          </div>
          <button
            onClick={onClose}
            className="ml-auto lg:hidden text-sidebar-foreground/60 hover:text-sidebar-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <div className="space-y-1">
            {visibleItems.map((item) => {
              const active = location === item.href || (item.href !== "/" && location.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href} onClick={onClose}>
                  <div
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                      transition-colors duration-150 cursor-pointer
                      ${active
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
                      }
                    `}
                  >
                    <span className="shrink-0">{item.icon}</span>
                    <span className={`whitespace-nowrap transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0 lg:opacity-0"}`}>
                      {item.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User info at bottom */}
        {user && (
          <div className={`p-4 border-t border-sidebar-border overflow-hidden ${open ? "block" : "hidden lg:hidden"}`}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-sidebar-primary flex items-center justify-center text-xs font-bold text-sidebar-primary-foreground shrink-0">
                {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-sidebar-foreground truncate">{user.name}</p>
                <p className="text-[10px] text-sidebar-foreground/50 capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

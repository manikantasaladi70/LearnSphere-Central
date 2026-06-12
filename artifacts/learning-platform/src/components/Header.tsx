import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Bell, Sun, Moon, Menu, Search, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/lib/auth";
import { getNotifications, markAllNotificationsRead, getUnreadCount } from "@/lib/storage";
import { getTheme, setTheme } from "@/lib/storage";
import { useEffect } from "react";

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { user, logout } = useAuthStore();
  const [, setLocation] = useLocation();
  const [dark, setDark] = useState(getTheme() === "dark");
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(getNotifications());
  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    setTheme(dark ? "dark" : "light");
  }, [dark]);

  function handleMarkRead() {
    markAllNotificationsRead();
    setNotifications(getNotifications());
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/courses?q=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearch(false);
      setSearchQuery("");
    }
  }

  function getInitials(name: string) {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  }

  return (
    <header className="h-14 border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-40 flex items-center px-4 gap-3">
      <button
        onClick={onMenuToggle}
        data-testid="button-menu-toggle"
        className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
      >
        <Menu className="w-4 h-4" />
      </button>

      <Link href="/" className="flex items-center gap-2 font-bold text-foreground shrink-0">
        <GraduationCap className="w-5 h-5 text-primary" />
        <span className="hidden sm:block text-sm">EduVerse</span>
      </Link>

      <div className="flex-1" />

      {showSearch ? (
        <form onSubmit={handleSearch} className="flex-1 max-w-sm flex items-center gap-2">
          <Input
            autoFocus
            type="search"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-8 text-sm"
            data-testid="input-search"
          />
          <button type="button" onClick={() => setShowSearch(false)} className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <button
          onClick={() => setShowSearch(true)}
          data-testid="button-search"
          className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>
      )}

      <button
        onClick={() => setDark(!dark)}
        data-testid="button-theme-toggle"
        className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
      >
        {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      <div className="relative">
        <button
          onClick={() => { setShowNotifications(!showNotifications); if (!showNotifications) setNotifications(getNotifications()); }}
          data-testid="button-notifications"
          className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors relative"
        >
          <Bell className="w-4 h-4" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 flex items-center justify-center bg-primary text-primary-foreground rounded-full text-[10px] font-bold animate-pulse">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-10 w-80 bg-popover border border-popover-border rounded-xl shadow-lg z-50 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <span className="font-semibold text-sm text-foreground">Notifications</span>
              <button onClick={handleMarkRead} className="text-xs text-primary hover:underline">Mark all read</button>
            </div>
            <div className="max-h-72 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="py-8 text-center text-sm text-muted-foreground">No notifications</div>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} className={`px-4 py-3 border-b border-border last:border-0 ${!n.read ? "bg-primary/5" : ""}`}>
                    <p className="text-sm font-medium text-foreground">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button data-testid="button-user-menu" className="focus:outline-none">
              <Avatar className="w-8 h-8 cursor-pointer ring-2 ring-transparent hover:ring-primary transition-all">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-3 py-2">
              <p className="text-sm font-semibold text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/profile" data-testid="link-profile">Profile</Link>
            </DropdownMenuItem>
            {user.role === "student" ? (
              <DropdownMenuItem asChild>
                <Link href="/dashboard" data-testid="link-dashboard">Dashboard</Link>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem asChild>
                <Link href="/instructor" data-testid="link-instructor">Instructor Dashboard</Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => { logout(); setLocation("/"); }}
              data-testid="button-logout"
              className="text-destructive focus:text-destructive"
            >
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Link href="/login">
          <Button size="sm" className="h-8 text-xs" data-testid="button-login">Sign in</Button>
        </Link>
      )}
    </header>
  );
}

import { create } from "zustand";

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: "student" | "instructor";
  avatar: string | null;
  bio: string;
  joined: string;
}

export const mockUsers: User[] = [
  {
    id: "s1",
    name: "Alex Rivera",
    email: "student@demo.com",
    password: "demo123",
    role: "student",
    avatar: null,
    bio: "Full-stack developer in training",
    joined: "2024-01-15",
  },
  {
    id: "i1",
    name: "Sarah Chen",
    email: "instructor@demo.com",
    password: "demo123",
    role: "instructor",
    avatar: null,
    bio: "Senior software engineer with 10 years experience",
    joined: "2023-06-01",
  },
];

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem("eduverse_auth") || "null"),
  login: (user) => {
    const safeUser = { ...user };
    delete safeUser.password;
    localStorage.setItem("eduverse_auth", JSON.stringify(safeUser));
    set({ user: safeUser });
  },
  logout: () => {
    localStorage.removeItem("eduverse_auth");
    set({ user: null });
  },
}));

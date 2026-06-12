export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: "video" | "reading" | "quiz" | "assignment";
  videoUrl?: string;
  description: string;
  resources?: { name: string; url: string }[];
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: {
    name: string;
    title: string;
    avatar: string | null;
  };
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  totalLessons: number;
  price: number;
  rating: number;
  reviewCount: number;
  thumbnail: string;
  tags: string[];
  enrolled: number;
  modules: Module[];
}

export const courses: Course[] = [
  {
    id: "c1",
    title: "Complete Web Development Bootcamp",
    description: "Learn web development from scratch. HTML, CSS, JavaScript, React, Node, and more.",
    longDescription: "The only course you need to learn web development. We cover everything from the basics of HTML to advanced React patterns and backend deployment.",
    instructor: {
      name: "Sarah Chen",
      title: "Senior Software Engineer",
      avatar: null,
    },
    category: "Web Development",
    level: "Beginner",
    duration: "48h",
    totalLessons: 112,
    price: 0,
    rating: 4.9,
    reviewCount: 12847,
    thumbnail: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80",
    tags: ["HTML", "CSS", "JavaScript", "React", "NodeJS"],
    enrolled: 89432,
    modules: [
      {
        id: "m1",
        title: "HTML Fundamentals",
        lessons: [
          { id: "l1", title: "Introduction to HTML", duration: "10:00", type: "video", videoUrl: "X_u6Xn0GWQ0", description: "Learn the basics of HTML5." },
          { id: "l2", title: "Semantic Tags", duration: "15:20", type: "video", videoUrl: "qz0aGYrrlhU", description: "Learn how to use semantic HTML for better accessibility." },
          { id: "l3", title: "HTML Quiz", duration: "5:00", type: "quiz", description: "Test your HTML knowledge." },
        ]
      },
      {
        id: "m2",
        title: "CSS Mastery",
        lessons: [
          { id: "l4", title: "CSS Basics", duration: "12:45", type: "video", videoUrl: "qz0aGYrrlhU", description: "Styling your pages." },
          { id: "l5", title: "Flexbox and Grid", duration: "25:30", type: "video", videoUrl: "qz0aGYrrlhU", description: "Modern layout techniques." },
        ]
      },
      {
        id: "m3",
        title: "JavaScript Essentials",
        lessons: [
          { id: "l6", title: "Variables and Functions", duration: "18:10", type: "video", videoUrl: "PkZNo7MFNFg", description: "Basic JS concepts." },
          { id: "l7", title: "DOM Manipulation", duration: "22:15", type: "video", videoUrl: "PkZNo7MFNFg", description: "Interacting with the webpage." },
          { id: "l8", title: "JS Quiz", duration: "10:00", type: "quiz", description: "Test your JS knowledge." }
        ]
      }
    ]
  },
  {
    id: "c2",
    title: "React - The Complete Guide",
    description: "Dive deep into React. Learn Hooks, Context, Redux, Next.js, and more.",
    longDescription: "Master React with this comprehensive guide covering everything from fundamental components to advanced performance optimization.",
    instructor: {
      name: "Alex Rivera",
      title: "Frontend Architect",
      avatar: null,
    },
    category: "React",
    level: "Intermediate",
    duration: "36h",
    totalLessons: 84,
    price: 0,
    rating: 4.8,
    reviewCount: 8932,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80",
    tags: ["React", "Hooks", "Redux", "NextJS"],
    enrolled: 54210,
    modules: [
      {
        id: "m1",
        title: "React Fundamentals",
        lessons: [
          { id: "l1", title: "What is React?", duration: "12:00", type: "video", videoUrl: "w7ejDZ8SWv8", description: "Introduction to React." },
          { id: "l2", title: "Components and Props", duration: "15:45", type: "video", videoUrl: "w7ejDZ8SWv8", description: "Building reusable UI." },
          { id: "l3", title: "React Basics Quiz", duration: "5:00", type: "quiz", description: "Check your understanding." }
        ]
      },
      {
        id: "m2",
        title: "Hooks Deep Dive",
        lessons: [
          { id: "l4", title: "useState and useEffect", duration: "20:30", type: "video", videoUrl: "w7ejDZ8SWv8", description: "Managing state and side effects." },
          { id: "l5", title: "Custom Hooks", duration: "18:00", type: "video", videoUrl: "w7ejDZ8SWv8", description: "Extracting reusable logic." }
        ]
      }
    ]
  },
  {
    id: "c3",
    title: "JavaScript Algorithms & Data Structures",
    description: "Master algorithms and data structures using JavaScript.",
    longDescription: "Prepare for technical interviews and improve your problem-solving skills with this in-depth DSA course in JavaScript.",
    instructor: {
      name: "Jordan Lee",
      title: "Algorithm Expert",
      avatar: null,
    },
    category: "JavaScript",
    level: "Intermediate",
    duration: "20h",
    totalLessons: 56,
    price: 0,
    rating: 4.7,
    reviewCount: 6521,
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80",
    tags: ["Algorithms", "Data Structures", "JavaScript"],
    enrolled: 41230,
    modules: [
      {
        id: "m1",
        title: "Big O Notation",
        lessons: [
          { id: "l1", title: "Understanding Time Complexity", duration: "15:00", type: "video", videoUrl: "8hly31xKli0", description: "Introduction to Big O." }
        ]
      }
    ]
  },
  {
    id: "c4",
    title: "Python for Everybody",
    description: "Learn Python from the ground up.",
    longDescription: "A beginner-friendly introduction to Python programming.",
    instructor: {
      name: "Taylor Swift",
      title: "Data Scientist",
      avatar: null,
    },
    category: "Python",
    level: "Beginner",
    duration: "28h",
    totalLessons: 68,
    price: 0,
    rating: 4.9,
    reviewCount: 15200,
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&q=80",
    tags: ["Python", "Programming"],
    enrolled: 103000,
    modules: [
      {
        id: "m1",
        title: "Getting Started",
        lessons: [
          { id: "l1", title: "Installing Python", duration: "10:00", type: "video", videoUrl: "rfscVS0vtbw", description: "Setting up your environment." }
        ]
      }
    ]
  },
  {
    id: "c5",
    title: "Data Structures & Algorithms Masterclass",
    description: "Advanced DSA concepts.",
    longDescription: "Deep dive into trees, graphs, dynamic programming, and more.",
    instructor: {
      name: "Jordan Lee",
      title: "Algorithm Expert",
      avatar: null,
    },
    category: "Data Structures",
    level: "Advanced",
    duration: "40h",
    totalLessons: 95,
    price: 0,
    rating: 4.8,
    reviewCount: 5400,
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&q=80",
    tags: ["DSA", "Advanced"],
    enrolled: 32100,
    modules: [
      {
        id: "m1",
        title: "Graphs",
        lessons: [
          { id: "l1", title: "Graph Traversal", duration: "25:00", type: "video", videoUrl: "8hly31xKli0", description: "BFS and DFS." }
        ]
      }
    ]
  },
  {
    id: "c6",
    title: "AI & Machine Learning Fundamentals",
    description: "Intro to AI and ML concepts.",
    longDescription: "Learn the basics of neural networks, supervised learning, and more.",
    instructor: {
      name: "Dr. Alan Turing",
      title: "AI Researcher",
      avatar: null,
    },
    category: "Machine Learning",
    level: "Intermediate",
    duration: "32h",
    totalLessons: 76,
    price: 0,
    rating: 4.8,
    reviewCount: 7800,
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80",
    tags: ["AI", "ML", "Data Science"],
    enrolled: 45300,
    modules: [
      {
        id: "m1",
        title: "Intro to AI",
        lessons: [
          { id: "l1", title: "What is Machine Learning?", duration: "18:00", type: "video", videoUrl: "aircAruvnKk", description: "Overview of ML." }
        ]
      }
    ]
  },
  {
    id: "c7",
    title: "SQL & Database Design",
    description: "Master relational databases.",
    longDescription: "Learn SQL queries, database normalization, and optimization.",
    instructor: {
      name: "Edgar Codd",
      title: "Database Admin",
      avatar: null,
    },
    category: "SQL",
    level: "Beginner",
    duration: "18h",
    totalLessons: 48,
    price: 0,
    rating: 4.7,
    reviewCount: 9200,
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&q=80",
    tags: ["SQL", "Databases"],
    enrolled: 62400,
    modules: [
      {
        id: "m1",
        title: "Basic Queries",
        lessons: [
          { id: "l1", title: "SELECT and WHERE", duration: "14:00", type: "video", videoUrl: "HXV3zeQKqGY", description: "Querying data." }
        ]
      }
    ]
  },
  {
    id: "c8",
    title: "UI/UX Design Fundamentals",
    description: "Learn to design beautiful interfaces.",
    longDescription: "A comprehensive guide to user interface and user experience design principles.",
    instructor: {
      name: "Mia Design",
      title: "Product Designer",
      avatar: null,
    },
    category: "UI/UX",
    level: "Beginner",
    duration: "24h",
    totalLessons: 58,
    price: 0,
    rating: 4.6,
    reviewCount: 4300,
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80",
    tags: ["Design", "Figma", "UX"],
    enrolled: 28900,
    modules: [
      {
        id: "m1",
        title: "Design Principles",
        lessons: [
          { id: "l1", title: "Color Theory", duration: "16:00", type: "video", videoUrl: "c9Wg6Cb_YlU", description: "Using colors effectively." }
        ]
      }
    ]
  },
  {
    id: "c9",
    title: "Advanced React Patterns & Architecture",
    description: "Build scalable React applications.",
    longDescription: "Learn advanced patterns like render props, compound components, and scalable architecture.",
    instructor: {
      name: "Alex Rivera",
      title: "Frontend Architect",
      avatar: null,
    },
    category: "React",
    level: "Advanced",
    duration: "22h",
    totalLessons: 52,
    price: 0,
    rating: 4.9,
    reviewCount: 3100,
    thumbnail: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=400&q=80",
    tags: ["React", "Architecture", "Advanced"],
    enrolled: 18700,
    modules: [
      {
        id: "m1",
        title: "Advanced Patterns",
        lessons: [
          { id: "l1", title: "Compound Components", duration: "22:00", type: "video", videoUrl: "w7ejDZ8SWv8", description: "Flexible component design." }
        ]
      }
    ]
  },
  {
    id: "c10",
    title: "Git & GitHub Mastery",
    description: "Version control for developers.",
    longDescription: "Master Git commands, branching strategies, and collaboration on GitHub.",
    instructor: {
      name: "Linus Torvalds",
      title: "Software Engineer",
      avatar: null,
    },
    category: "Git",
    level: "Beginner",
    duration: "12h",
    totalLessons: 32,
    price: 0,
    rating: 4.8,
    reviewCount: 11400,
    thumbnail: "https://images.unsplash.com/photo-1618401471353-b98a5efa5612?w=400&q=80",
    tags: ["Git", "GitHub", "Version Control"],
    enrolled: 78000,
    modules: [
      {
        id: "m1",
        title: "Git Basics",
        lessons: [
          { id: "l1", title: "Init and Commit", duration: "12:00", type: "video", videoUrl: "RGOj5yH7evk", description: "Saving changes." }
        ]
      }
    ]
  }
];

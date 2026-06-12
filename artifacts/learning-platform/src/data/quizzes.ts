export interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  lessonId: string;
  title: string;
  questions: Question[];
}

export const quizzes: Quiz[] = [
  {
    id: "q1",
    courseId: "c1",
    lessonId: "l3",
    title: "HTML Fundamentals Quiz",
    questions: [
      {
        id: "q1_1",
        question: "What does HTML stand for?",
        options: ["Hyper Text Pre Processor", "Hyper Text Markup Language", "Hyper Text Multiple Language", "Hyper Tool Multi Language"],
        correctIndex: 1,
        explanation: "HTML stands for Hyper Text Markup Language."
      },
      {
        id: "q1_2",
        question: "Which tag is used for the largest heading?",
        options: ["<h6>", "<head>", "<heading>", "<h1>"],
        correctIndex: 3,
        explanation: "<h1> is the largest heading tag in HTML."
      }
    ]
  },
  {
    id: "q2",
    courseId: "c1",
    lessonId: "l8",
    title: "JavaScript Essentials Quiz",
    questions: [
      {
        id: "q2_1",
        question: "What does 'typeof null' return in JavaScript?",
        options: ["null", "object", "undefined", "string"],
        correctIndex: 1,
        explanation: "Due to a historical bug in JavaScript, typeof null returns 'object'."
      },
      {
        id: "q2_2",
        question: "Which method creates a new array with test results?",
        options: ["forEach", "map", "filter", "reduce"],
        correctIndex: 2,
        explanation: "filter() creates a new array with elements that pass the test."
      },
      {
        id: "q2_3",
        question: "What is a closure?",
        options: ["A loop", "Function with access to outer scope", "An error", "A class"],
        correctIndex: 1,
        explanation: "A closure is a function having access to the parent scope, even after the parent function has closed."
      }
    ]
  }
];

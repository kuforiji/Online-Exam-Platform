import React, { useState, createContext, useContext } from 'react';
// --- Types ---
export type User = {
  id: string;
  name: string;
  email: string;
};
export type View =
'landing' |
'auth' |
'dashboard' |
'upload' |
'create-exam' |
'exam-intro' |
'exam-taking' |
'result' |
'review';
export type Material = {
  id: string;
  title: string;
  subject: string;
  level: string;
  description?: string;
  uploadDate: string;
  fileName: string;
  fileType: 'pdf' | 'doc' | 'txt';
};
export type Question = {
  id: string;
  text: string;
  options: string[]; // [A, B, C, D]
  correctAnswer: number; // 0-3
  difficulty: 'Easy' | 'Medium' | 'Hard';
  explanation?: string;
};
export type Exam = {
  id: string;
  title: string;
  materialIds: string[];
  questionCount: number;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Mixed';
  timeLimit: number; // minutes
  passMark: number; // percentage (75)
  questions: Question[];
  createdAt: string;
};
export type ExamResult = {
  id: string;
  examId: string;
  examTitle: string;
  score: number; // percentage
  passed: boolean;
  answers: {
    questionId: string;
    selectedOption: number;
  }[];
  timeSpent: number; // seconds
  date: string;
};
// --- Mock Data ---
const MOCK_MATERIALS: Material[] = [
{
  id: 'm1',
  title: 'Biology 101: Cell Structure',
  subject: 'Biology',
  level: '100L',
  uploadDate: '2023-10-15',
  fileName: 'bio_101_intro.pdf',
  fileType: 'pdf'
},
{
  id: 'm2',
  title: 'Chemistry Basics',
  subject: 'Chemistry',
  level: 'Beginner',
  uploadDate: '2023-10-20',
  fileName: 'chem_basics.docx',
  fileType: 'doc'
},
{
  id: 'm3',
  title: 'Physics Fundamentals',
  subject: 'Physics',
  level: 'Advanced',
  uploadDate: '2023-11-05',
  fileName: 'physics_forces.pdf',
  fileType: 'pdf'
}];

const MOCK_EXAMS: Exam[] = [
{
  id: 'e1',
  title: 'Biology Mid-Term Prep',
  materialIds: ['m1'],
  questionCount: 5,
  difficulty: 'Medium',
  timeLimit: 15,
  passMark: 75,
  createdAt: '2023-10-25',
  questions: [
  {
    id: 'q1',
    text: 'Which organelle is known as the powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
    correctAnswer: 1,
    difficulty: 'Easy',
    explanation:
    "Mitochondria generate most of the chemical energy needed to power the cell's biochemical reactions."
  },
  {
    id: 'q2',
    text: 'What is the primary function of the cell membrane?',
    options: [
    'Energy production',
    'Protein synthesis',
    'Protection and transport',
    'DNA storage'],

    correctAnswer: 2,
    difficulty: 'Medium'
  },
  {
    id: 'q3',
    text: 'Which of these is NOT found in animal cells?',
    options: ['Cell wall', 'Cell membrane', 'Cytoplasm', 'Nucleus'],
    correctAnswer: 0,
    difficulty: 'Medium'
  },
  {
    id: 'q4',
    text: 'What is the process by which cells divide?',
    options: ['Respiration', 'Photosynthesis', 'Mitosis', 'Digestion'],
    correctAnswer: 2,
    difficulty: 'Easy'
  },
  {
    id: 'q5',
    text: 'Which molecule carries genetic information?',
    options: ['RNA', 'Protein', 'Lipid', 'DNA'],
    correctAnswer: 3,
    difficulty: 'Easy'
  }]

},
{
  id: 'e2',
  title: 'Physics Quick Quiz',
  materialIds: ['m3'],
  questionCount: 5,
  difficulty: 'Hard',
  timeLimit: 10,
  passMark: 75,
  createdAt: '2023-11-10',
  questions: [
  {
    id: 'pq1',
    text: 'What is the unit of Force?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    correctAnswer: 2,
    difficulty: 'Easy'
  },
  {
    id: 'pq2',
    text: 'Which law states F = ma?',
    options: [
    "Newton's First Law",
    "Newton's Second Law",
    "Newton's Third Law",
    'Law of Gravity'],

    correctAnswer: 1,
    difficulty: 'Medium'
  },
  {
    id: 'pq3',
    text: 'What is the acceleration due to gravity on Earth?',
    options: ['9.8 m/s²', '10.5 m/s²', '8.9 m/s²', '9.2 m/s²'],
    correctAnswer: 0,
    difficulty: 'Easy'
  },
  {
    id: 'pq4',
    text: 'Kinetic energy is dependent on?',
    options: ['Mass only', 'Velocity only', 'Mass and Velocity', 'Height'],
    correctAnswer: 2,
    difficulty: 'Medium'
  },
  {
    id: 'pq5',
    text: 'What is the rate of change of velocity?',
    options: ['Speed', 'Acceleration', 'Displacement', 'Momentum'],
    correctAnswer: 1,
    difficulty: 'Easy'
  }]

}];

const MOCK_RESULTS: ExamResult[] = [
{
  id: 'r1',
  examId: 'e1',
  examTitle: 'Biology Mid-Term Prep',
  score: 80,
  passed: true,
  answers: [
  {
    questionId: 'q1',
    selectedOption: 1
  },
  {
    questionId: 'q2',
    selectedOption: 2
  },
  {
    questionId: 'q3',
    selectedOption: 0
  },
  {
    questionId: 'q4',
    selectedOption: 2
  },
  {
    questionId: 'q5',
    selectedOption: 0
  } // Wrong
  ],
  timeSpent: 450,
  date: '2023-11-01'
}];

// --- Context ---
interface AppContextType {
  currentUser: User | null;
  currentView: View;
  materials: Material[];
  exams: Exam[];
  results: ExamResult[];
  activeExam: Exam | null;
  activeResult: ExamResult | null;
  // Actions
  login: (email: string, name: string) => void;
  logout: () => void;
  navigateTo: (view: View) => void;
  addMaterial: (material: Material) => void;
  addExam: (exam: Exam) => void;
  startExam: (examId: string) => void;
  submitExam: (
  examId: string,
  answers: {
    questionId: string;
    selectedOption: number;
  }[],
  timeSpent: number)
  => void;
  viewResult: (resultId: string) => void;
}
const AppContext = createContext<AppContextType | undefined>(undefined);
export function AppProvider({ children }: {children: ReactNode;}) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('landing');
  const [materials, setMaterials] = useState<Material[]>(MOCK_MATERIALS);
  const [exams, setExams] = useState<Exam[]>(MOCK_EXAMS);
  const [results, setResults] = useState<ExamResult[]>(MOCK_RESULTS);
  const [activeExam, setActiveExam] = useState<Exam | null>(null);
  const [activeResult, setActiveResult] = useState<ExamResult | null>(null);
  const login = (email: string, name: string) => {
    setCurrentUser({
      id: 'u1',
      name,
      email
    });
    setCurrentView('dashboard');
  };
  const logout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
  };
  const navigateTo = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };
  const addMaterial = (material: Material) => {
    setMaterials([material, ...materials]);
  };
  const addExam = (exam: Exam) => {
    setExams([exam, ...exams]);
  };
  const startExam = (examId: string) => {
    const exam = exams.find((e) => e.id === examId);
    if (exam) {
      setActiveExam(exam);
      navigateTo('exam-intro');
    }
  };
  const submitExam = (
  examId: string,
  answers: {
    questionId: string;
    selectedOption: number;
  }[],
  timeSpent: number) =>
  {
    const exam = exams.find((e) => e.id === examId);
    if (!exam) return;
    let correctCount = 0;
    answers.forEach((ans) => {
      const question = exam.questions.find((q) => q.id === ans.questionId);
      if (question && question.correctAnswer === ans.selectedOption) {
        correctCount++;
      }
    });
    const score = Math.round(correctCount / exam.questions.length * 100);
    const passed = score >= exam.passMark;
    const newResult: ExamResult = {
      id: `r${Date.now()}`,
      examId,
      examTitle: exam.title,
      score,
      passed,
      answers,
      timeSpent,
      date: new Date().toISOString().split('T')[0]
    };
    setResults([newResult, ...results]);
    setActiveResult(newResult);
    navigateTo('result');
  };
  const viewResult = (resultId: string) => {
    const result = results.find((r) => r.id === resultId);
    if (result) {
      setActiveResult(result);
      navigateTo('result');
    }
  };
  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentView,
        materials,
        exams,
        results,
        activeExam,
        activeResult,
        login,
        logout,
        navigateTo,
        addMaterial,
        addExam,
        startExam,
        submitExam,
        viewResult
      }}>

      {children}
    </AppContext.Provider>);

}
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
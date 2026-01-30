import React, { useState } from 'react';
import { useApp, Question } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Card, CardBody, CardHeader, CardFooter } from '../components/ui/Card';
import { Progress } from '../components/ui/Progress';
import { Badge } from '../components/ui/Badge';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Share2,
  CheckCircle2,
  Sparkles,
  Wand2,
  RefreshCw } from
'lucide-react';
// Question templates for AI generation based on subjects
const QUESTION_TEMPLATES: Record<
  string,
  {
    questions: Omit<Question, 'id'>[];
  }> =
{
  Biology: {
    questions: [
    {
      text: 'Which organelle is known as the powerhouse of the cell?',
      options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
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
      text: 'Which of these is NOT found in animal cells?',
      options: ['Cell wall', 'Cell membrane', 'Cytoplasm', 'Nucleus'],
      correctAnswer: 0,
      difficulty: 'Medium'
    },
    {
      text: 'What is the process by which cells divide?',
      options: ['Respiration', 'Photosynthesis', 'Mitosis', 'Digestion'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'Which molecule carries genetic information?',
      options: ['RNA', 'Protein', 'Lipid', 'DNA'],
      correctAnswer: 3,
      difficulty: 'Easy'
    },
    {
      text: 'What is the function of ribosomes?',
      options: [
      'Energy storage',
      'Protein synthesis',
      'Cell division',
      'Waste removal'],

      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'Which process converts glucose to energy?',
      options: [
      'Photosynthesis',
      'Cellular respiration',
      'Fermentation',
      'Osmosis'],

      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'What is the largest organ in the human body?',
      options: ['Heart', 'Liver', 'Skin', 'Brain'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'Which blood type is the universal donor?',
      options: ['A', 'B', 'AB', 'O'],
      correctAnswer: 3,
      difficulty: 'Medium'
    },
    {
      text: 'What is the basic unit of life?',
      options: ['Atom', 'Molecule', 'Cell', 'Organ'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'Which vitamin is produced when skin is exposed to sunlight?',
      options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin E'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the function of white blood cells?',
      options: [
      'Carry oxygen',
      'Fight infection',
      'Clot blood',
      'Transport nutrients'],

      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'Which organ produces insulin?',
      options: ['Liver', 'Kidney', 'Pancreas', 'Stomach'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the process of cell eating called?',
      options: ['Pinocytosis', 'Phagocytosis', 'Exocytosis', 'Endocytosis'],
      correctAnswer: 1,
      difficulty: 'Hard'
    },
    {
      text: 'How many chromosomes do humans have?',
      options: ['23', '46', '48', '44'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What is the powerhouse of photosynthesis?',
      options: ['Mitochondria', 'Chloroplast', 'Nucleus', 'Vacuole'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'Which part of the brain controls balance?',
      options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Hypothalamus'],
      correctAnswer: 1,
      difficulty: 'Hard'
    },
    {
      text: 'What type of bond holds DNA strands together?',
      options: ['Ionic', 'Covalent', 'Hydrogen', 'Metallic'],
      correctAnswer: 2,
      difficulty: 'Hard'
    },
    {
      text: 'Which enzyme breaks down starch?',
      options: ['Lipase', 'Protease', 'Amylase', 'Lactase'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the study of fungi called?',
      options: ['Botany', 'Mycology', 'Zoology', 'Virology'],
      correctAnswer: 1,
      difficulty: 'Hard'
    }]

  },
  Chemistry: {
    questions: [
    {
      text: 'What is the chemical symbol for gold?',
      options: ['Go', 'Gd', 'Au', 'Ag'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'How many electrons can the first shell hold?',
      options: ['2', '8', '18', '32'],
      correctAnswer: 0,
      difficulty: 'Medium'
    },
    {
      text: 'What is the pH of pure water?',
      options: ['0', '7', '14', '1'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'Which element has the atomic number 1?',
      options: ['Helium', 'Hydrogen', 'Lithium', 'Carbon'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What type of bond involves sharing electrons?',
      options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: "What is the most abundant gas in Earth's atmosphere?",
      options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'Which acid is found in vinegar?',
      options: [
      'Citric acid',
      'Acetic acid',
      'Sulfuric acid',
      'Hydrochloric acid'],

      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'What is the atomic number of carbon?',
      options: ['4', '6', '8', '12'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'Which element is a noble gas?',
      options: ['Chlorine', 'Nitrogen', 'Neon', 'Oxygen'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the formula for table salt?',
      options: ['NaCl', 'KCl', 'CaCl2', 'MgCl2'],
      correctAnswer: 0,
      difficulty: 'Easy'
    },
    {
      text: 'Which subatomic particle has no charge?',
      options: ['Proton', 'Electron', 'Neutron', 'Positron'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'What is the molar mass of water (H2O)?',
      options: ['16 g/mol', '18 g/mol', '20 g/mol', '22 g/mol'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'Which reaction releases energy?',
      options: ['Endothermic', 'Exothermic', 'Isothermic', 'Adiabatic'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: "What is Avogadro's number?",
      options: ['6.02 × 10²³', '3.14 × 10²³', '9.8 × 10²³', '1.6 × 10²³'],
      correctAnswer: 0,
      difficulty: 'Hard'
    },
    {
      text: 'Which element has the highest electronegativity?',
      options: ['Oxygen', 'Chlorine', 'Fluorine', 'Nitrogen'],
      correctAnswer: 2,
      difficulty: 'Hard'
    },
    {
      text: 'What is the oxidation state of oxygen in most compounds?',
      options: ['-1', '-2', '+2', '0'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'Which gas is produced during photosynthesis?',
      options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'What is the name of NaOH?',
      options: [
      'Sodium chloride',
      'Sodium hydroxide',
      'Sodium oxide',
      'Sodium carbonate'],

      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'Which type of reaction combines two substances?',
      options: [
      'Decomposition',
      'Synthesis',
      'Single replacement',
      'Combustion'],

      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: "What determines an element's chemical properties?",
      options: ['Protons', 'Neutrons', 'Electrons', 'Mass'],
      correctAnswer: 2,
      difficulty: 'Hard'
    }]

  },
  Physics: {
    questions: [
    {
      text: 'What is the unit of Force?',
      options: ['Joule', 'Watt', 'Newton', 'Pascal'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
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
      text: 'What is the acceleration due to gravity on Earth?',
      options: ['9.8 m/s²', '10.5 m/s²', '8.9 m/s²', '9.2 m/s²'],
      correctAnswer: 0,
      difficulty: 'Easy'
    },
    {
      text: 'Kinetic energy is dependent on?',
      options: ['Mass only', 'Velocity only', 'Mass and Velocity', 'Height'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the rate of change of velocity?',
      options: ['Speed', 'Acceleration', 'Displacement', 'Momentum'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What is the SI unit of electric current?',
      options: ['Volt', 'Ohm', 'Ampere', 'Watt'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'Which color of light has the longest wavelength?',
      options: ['Blue', 'Green', 'Red', 'Violet'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the speed of light in vacuum?',
      options: ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '3 × 10⁴ m/s'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'Which type of energy is stored in a stretched spring?',
      options: ['Kinetic', 'Thermal', 'Potential', 'Nuclear'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'What is the unit of electrical resistance?',
      options: ['Ampere', 'Volt', 'Watt', 'Ohm'],
      correctAnswer: 3,
      difficulty: 'Easy'
    },
    {
      text: 'Sound cannot travel through?',
      options: ['Air', 'Water', 'Steel', 'Vacuum'],
      correctAnswer: 3,
      difficulty: 'Easy'
    },
    {
      text: 'What is the formula for work?',
      options: ['W = F/d', 'W = F × d', 'W = F + d', 'W = F - d'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'Which particle has a positive charge?',
      options: ['Electron', 'Neutron', 'Proton', 'Photon'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'What is the unit of frequency?',
      options: ['Second', 'Hertz', 'Meter', 'Newton'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What type of mirror is used in car headlights?',
      options: ['Plane', 'Convex', 'Concave', 'Cylindrical'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the principle behind hydraulic lifts?',
      options: ['Archimedes', 'Pascal', 'Bernoulli', 'Newton'],
      correctAnswer: 1,
      difficulty: 'Hard'
    },
    {
      text: 'Which law relates voltage, current, and resistance?',
      options: [
      "Faraday's Law",
      "Ohm's Law",
      "Coulomb's Law",
      "Ampere's Law"],

      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'What is the SI unit of power?',
      options: ['Joule', 'Newton', 'Watt', 'Pascal'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'What phenomenon causes a rainbow?',
      options: ['Reflection', 'Refraction', 'Dispersion', 'Diffraction'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the escape velocity from Earth?',
      options: ['7.9 km/s', '11.2 km/s', '15.4 km/s', '9.8 km/s'],
      correctAnswer: 1,
      difficulty: 'Hard'
    }]

  },
  General: {
    questions: [
    {
      text: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What is the largest ocean on Earth?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      correctAnswer: 3,
      difficulty: 'Easy'
    },
    {
      text: 'Who wrote "Romeo and Juliet"?',
      options: [
      'Charles Dickens',
      'William Shakespeare',
      'Jane Austen',
      'Mark Twain'],

      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What is the chemical formula for water?',
      options: ['CO2', 'H2O', 'NaCl', 'O2'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'How many continents are there?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'What is the largest mammal?',
      options: ['Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'Which country has the largest population?',
      options: ['USA', 'India', 'China', 'Russia'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What year did World War II end?',
      options: ['1943', '1944', '1945', '1946'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'What is the hardest natural substance?',
      options: ['Gold', 'Iron', 'Diamond', 'Platinum'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'Which element does "O" represent?',
      options: ['Gold', 'Oxygen', 'Osmium', 'Oganesson'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What is the smallest prime number?',
      options: ['0', '1', '2', '3'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'How many sides does a hexagon have?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      text: 'What is the currency of Japan?',
      options: ['Yuan', 'Won', 'Yen', 'Ringgit'],
      correctAnswer: 2,
      difficulty: 'Medium'
    },
    {
      text: 'Which gas do plants absorb from the atmosphere?',
      options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
      correctAnswer: 2,
      difficulty: 'Easy'
    },
    {
      text: 'What is the longest river in the world?',
      options: ['Amazon', 'Nile', 'Mississippi', 'Yangtze'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'How many bones are in the adult human body?',
      options: ['186', '206', '226', '246'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      text: 'What is the speed of sound in air (approx)?',
      options: ['343 m/s', '299 m/s', '400 m/s', '500 m/s'],
      correctAnswer: 0,
      difficulty: 'Hard'
    },
    {
      text: 'Which planet has the most moons?',
      options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
      correctAnswer: 1,
      difficulty: 'Hard'
    },
    {
      text: 'What is the boiling point of water in Fahrenheit?',
      options: ['100°F', '180°F', '212°F', '250°F'],
      correctAnswer: 2,
      difficulty: 'Medium'
    }]

  }
};
// Function to generate questions based on subject and count
function generateQuestions(
subject: string,
count: number,
difficulty: string)
: Question[] {
  const subjectKey =
  Object.keys(QUESTION_TEMPLATES).find((key) =>
  subject.toLowerCase().includes(key.toLowerCase())
  ) || 'General';
  const templateQuestions = QUESTION_TEMPLATES[subjectKey].questions;
  const questions: Question[] = [];
  // Filter by difficulty if not mixed
  let filteredQuestions =
  difficulty === 'Mixed' ?
  templateQuestions :
  templateQuestions.filter(
    (q) => q.difficulty === difficulty || difficulty === 'Mixed'
  );
  // If not enough questions of that difficulty, use all
  if (filteredQuestions.length < count) {
    filteredQuestions = templateQuestions;
  }
  // Generate questions up to the count
  for (let i = 0; i < count; i++) {
    const templateIndex = i % filteredQuestions.length;
    const template = filteredQuestions[templateIndex];
    // Add some variation for repeated questions
    const variation = Math.floor(i / filteredQuestions.length);
    questions.push({
      id: `gen_q_${i}`,
      text: template.text,
      options: [...template.options],
      correctAnswer: template.correctAnswer,
      difficulty:
      difficulty === 'Mixed' ?
      (['Easy', 'Medium', 'Hard'] as const)[i % 3] :
      template.difficulty,
      explanation: `This is an auto-generated question about ${subjectKey}.`
    });
  }
  // Shuffle questions for variety
  return questions.sort(() => Math.random() - 0.5);
}
export function CreateExamPage() {
  const { navigateTo, materials, addExam } = useApp();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [useAIGeneration, setUseAIGeneration] = useState(true);
  // Step 1 State
  const [examTitle, setExamTitle] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [questionCount, setQuestionCount] = useState('10');
  const [difficulty, setDifficulty] = useState('Medium');
  const [timeLimit, setTimeLimit] = useState('30');
  // Step 2 State (Questions)
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // Current editing question state
  const [qText, setQText] = useState('');
  const [qOptions, setQOptions] = useState(['', '', '', '']);
  const [qCorrect, setQCorrect] = useState(0);
  const [qDifficulty, setQDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>(
    'Medium'
  );
  const selectedMaterialData = materials.find((m) => m.id === selectedMaterial);
  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const count = parseInt(questionCount);
    if (useAIGeneration) {
      // AI Generation flow
      setIsGenerating(true);
      setGenerationProgress(0);
      // Simulate AI generation with progress
      const progressInterval = setInterval(() => {
        setGenerationProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + Math.random() * 15;
        });
      }, 200);
      // Simulate API delay based on question count
      const delay = Math.min(1500 + count * 20, 4000);
      setTimeout(() => {
        clearInterval(progressInterval);
        setGenerationProgress(100);
        const subject = selectedMaterialData?.subject || 'General';
        const generatedQuestions = generateQuestions(subject, count, difficulty);
        setQuestions(generatedQuestions);
        setTimeout(() => {
          setIsGenerating(false);
          setStep(2);
          loadQuestionIntoEditor(generatedQuestions[0]);
        }, 500);
      }, delay);
    } else {
      // Manual entry flow
      const initialQuestions: Question[] = Array(count).
      fill(null).
      map((_, i) => ({
        id: `new_q_${i}`,
        text: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        difficulty: difficulty as any
      }));
      setQuestions(initialQuestions);
      setStep(2);
      loadQuestionIntoEditor(initialQuestions[0]);
    }
  };
  const regenerateQuestions = () => {
    const count = parseInt(questionCount);
    const subject = selectedMaterialData?.subject || 'General';
    setIsGenerating(true);
    setGenerationProgress(0);
    const progressInterval = setInterval(() => {
      setGenerationProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return prev;
        }
        return prev + Math.random() * 20;
      });
    }, 150);
    setTimeout(() => {
      clearInterval(progressInterval);
      setGenerationProgress(100);
      const generatedQuestions = generateQuestions(subject, count, difficulty);
      setQuestions(generatedQuestions);
      setCurrentQuestionIndex(0);
      loadQuestionIntoEditor(generatedQuestions[0]);
      setTimeout(() => {
        setIsGenerating(false);
      }, 300);
    }, 1500);
  };
  const loadQuestionIntoEditor = (q: Question) => {
    setQText(q.text);
    setQOptions([...q.options]);
    setQCorrect(q.correctAnswer);
    setQDifficulty(q.difficulty);
  };
  const saveCurrentQuestion = () => {
    const updatedQuestions = [...questions];
    updatedQuestions[currentQuestionIndex] = {
      ...updatedQuestions[currentQuestionIndex],
      text: qText,
      options: qOptions,
      correctAnswer: qCorrect,
      difficulty: qDifficulty
    };
    setQuestions(updatedQuestions);
    return updatedQuestions;
  };
  const handleNextQuestion = () => {
    saveCurrentQuestion();
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      loadQuestionIntoEditor(questions[nextIndex]);
    }
  };
  const handlePrevQuestion = () => {
    saveCurrentQuestion();
    if (currentQuestionIndex > 0) {
      const prevIndex = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevIndex);
      loadQuestionIntoEditor(questions[prevIndex]);
    }
  };
  const handlePublish = () => {
    const finalQuestions = saveCurrentQuestion();
    const isValid = finalQuestions.every(
      (q) => q.text.trim() !== '' && q.options.every((o) => o.trim() !== '')
    );
    if (!isValid) {
      alert('Please fill in all questions and options before publishing.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      addExam({
        id: `e${Date.now()}`,
        title: examTitle,
        materialIds: [selectedMaterial],
        questionCount: parseInt(questionCount),
        difficulty: difficulty as any,
        timeLimit: parseInt(timeLimit),
        passMark: 75,
        questions: finalQuestions,
        createdAt: new Date().toISOString().split('T')[0]
      });
      setIsLoading(false);
      setIsPublished(true);
    }, 1500);
  };
  if (isPublished) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardBody className="py-12">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Share2 className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Exam Published!
            </h2>
            <p className="text-slate-500 mb-8">
              Your exam "{examTitle}" with {questionCount} questions is ready to
              be taken.
            </p>

            <div className="bg-slate-100 p-4 rounded-lg mb-8 flex items-center justify-between">
              <span className="text-sm text-slate-600 font-mono truncate mr-4">
                examforge.com/e/8f7d2a
              </span>
              <Button size="sm" variant="secondary">
                Copy
              </Button>
            </div>

            <div className="space-y-3">
              <Button fullWidth onClick={() => navigateTo('dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>);

  }
  // AI Generation Loading Screen
  if (isGenerating) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardBody className="py-12">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Sparkles className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Generating Questions
            </h2>
            <p className="text-slate-500 mb-6">
              AI is creating {questionCount} questions based on{' '}
              {selectedMaterialData?.subject || 'your material'}...
            </p>

            <div className="mb-4">
              <Progress
                value={generationProgress}
                className="h-2"
                color="blue" />

            </div>
            <p className="text-sm text-slate-400">
              {generationProgress < 30 && 'Analyzing material content...'}
              {generationProgress >= 30 &&
              generationProgress < 60 &&
              'Generating question variations...'}
              {generationProgress >= 60 &&
              generationProgress < 90 &&
              'Validating answers...'}
              {generationProgress >= 90 && 'Finalizing exam...'}
            </p>
          </CardBody>
        </Card>
      </div>);

  }
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() =>
            step === 1 ? navigateTo('dashboard') : setStep(step - 1)
            }
            className="flex items-center text-slate-500 hover:text-slate-900 transition-colors">

            <ArrowLeft className="h-4 w-4 mr-2" />
            {step === 1 ? 'Back to Dashboard' : 'Back to Setup'}
          </button>
          <div className="text-sm font-medium text-slate-500">
            Step {step} of 3
          </div>
        </div>

        <div className="mb-8">
          <Progress value={step / 3 * 100} className="h-2" />
        </div>

        {step === 1 &&
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Exam Setup
            </h1>
            <p className="text-slate-500 mb-8">
              Configure the basic rules for your exam.
            </p>

            <form onSubmit={handleStep1Submit}>
              <Card>
                <CardBody className="space-y-6">
                  <Input
                  label="Exam Title"
                  placeholder="e.g. Mid-Term Biology Review"
                  value={examTitle}
                  onChange={(e) => setExamTitle(e.target.value)}
                  required />


                  <Select
                  label="Source Material"
                  options={materials.map((m) => ({
                    value: m.id,
                    label: m.title
                  }))}
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  required />


                  <div className="grid grid-cols-2 gap-6">
                    <Select
                    label="Number of Questions"
                    options={[
                    {
                      value: '5',
                      label: '5 Questions'
                    },
                    {
                      value: '10',
                      label: '10 Questions'
                    },
                    {
                      value: '15',
                      label: '15 Questions'
                    },
                    {
                      value: '20',
                      label: '20 Questions'
                    },
                    {
                      value: '25',
                      label: '25 Questions'
                    },
                    {
                      value: '30',
                      label: '30 Questions'
                    },
                    {
                      value: '50',
                      label: '50 Questions'
                    },
                    {
                      value: '75',
                      label: '75 Questions'
                    },
                    {
                      value: '100',
                      label: '100 Questions'
                    },
                    {
                      value: '150',
                      label: '150 Questions'
                    },
                    {
                      value: '200',
                      label: '200 Questions'
                    }]
                    }
                    value={questionCount}
                    onChange={(e) => setQuestionCount(e.target.value)} />

                    <Select
                    label="Difficulty"
                    options={[
                    {
                      value: 'Easy',
                      label: 'Easy'
                    },
                    {
                      value: 'Medium',
                      label: 'Medium'
                    },
                    {
                      value: 'Hard',
                      label: 'Hard'
                    },
                    {
                      value: 'Mixed',
                      label: 'Mixed'
                    }]
                    }
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)} />

                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <Select
                    label="Time Limit"
                    options={[
                    {
                      value: '10',
                      label: '10 Minutes'
                    },
                    {
                      value: '15',
                      label: '15 Minutes'
                    },
                    {
                      value: '30',
                      label: '30 Minutes'
                    },
                    {
                      value: '45',
                      label: '45 Minutes'
                    },
                    {
                      value: '60',
                      label: '1 Hour'
                    },
                    {
                      value: '90',
                      label: '1.5 Hours'
                    },
                    {
                      value: '120',
                      label: '2 Hours'
                    },
                    {
                      value: '150',
                      label: '2.5 Hours'
                    },
                    {
                      value: '180',
                      label: '3 Hours'
                    }]
                    }
                    value={timeLimit}
                    onChange={(e) => setTimeLimit(e.target.value)} />

                    <Input
                    label="Pass Mark (%)"
                    value="75"
                    disabled
                    className="bg-slate-50" />

                  </div>

                  {/* AI Generation Toggle */}
                  <div className="border-t border-slate-100 pt-6">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          <Sparkles className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">
                            AI Auto-Generate Questions
                          </h3>
                          <p className="text-sm text-slate-500">
                            Let AI create questions based on your material
                          </p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={useAIGeneration}
                        onChange={(e) => setUseAIGeneration(e.target.checked)} />

                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    {!useAIGeneration &&
                  <p className="text-sm text-amber-600 mt-2 flex items-center gap-1">
                        <span>⚠️</span> You'll need to manually enter all{' '}
                        {questionCount} questions
                      </p>
                  }
                  </div>
                </CardBody>
                <CardFooter className="flex justify-end">
                  <Button type="submit">
                    {useAIGeneration ?
                  <>
                        <Wand2 className="h-4 w-4 mr-2" />
                        Generate Questions
                      </> :

                  'Continue to Questions'
                  }
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </div>
        }

        {step === 2 &&
        <div className="grid lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-3">
              <Card className="sticky top-24">
                <CardHeader className="flex justify-between items-center">
                  <h3 className="font-bold text-slate-900">Questions</h3>
                  {useAIGeneration &&
                <button
                  onClick={regenerateQuestions}
                  className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Regenerate all questions">

                      <RefreshCw className="h-4 w-4" />
                    </button>
                }
                </CardHeader>
                <CardBody className="p-2 max-h-[calc(100vh-300px)] overflow-y-auto">
                  <div className="space-y-1">
                    {questions.map((q, idx) =>
                  <button
                    key={idx}
                    onClick={() => {
                      saveCurrentQuestion();
                      setCurrentQuestionIndex(idx);
                      loadQuestionIntoEditor(questions[idx]);
                    }}
                    className={`
                          w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between
                          ${currentQuestionIndex === idx ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}
                        `}>

                        <span>Q{idx + 1}</span>
                        {q.text &&
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    }
                      </button>
                  )}
                  </div>
                </CardBody>
              </Card>
            </div>

            {/* Editor */}
            <div className="lg:col-span-9">
              <Card>
                <CardHeader className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold text-slate-900">
                      Question {currentQuestionIndex + 1} of {questions.length}
                    </h2>
                    {useAIGeneration &&
                  <Badge variant="info" className="text-xs">
                        <Sparkles className="h-3 w-3 mr-1" />
                        AI Generated
                      </Badge>
                  }
                  </div>
                  <Badge variant="neutral">{qDifficulty}</Badge>
                </CardHeader>
                <CardBody className="space-y-6">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-slate-700">
                      Question Text
                    </label>
                    <textarea
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                    placeholder="Enter your question here..."
                    value={qText}
                    onChange={(e) => setQText(e.target.value)} />

                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-slate-700">
                      Options (Select correct answer)
                    </label>
                    {qOptions.map((opt, idx) =>
                  <div key={idx} className="flex items-center gap-3">
                        <div
                      className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm shrink-0 transition-colors ${qCorrect === idx ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>

                          {['A', 'B', 'C', 'D'][idx]}
                        </div>
                        <Input
                      placeholder={`Option ${idx + 1}`}
                      value={opt}
                      onChange={(e) => {
                        const newOpts = [...qOptions];
                        newOpts[idx] = e.target.value;
                        setQOptions(newOpts);
                      }}
                      className="flex-1" />

                        <input
                      type="radio"
                      name="correctAnswer"
                      checked={qCorrect === idx}
                      onChange={() => setQCorrect(idx)}
                      className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer" />

                      </div>
                  )}
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Select
                    label="Difficulty Level"
                    options={[
                    {
                      value: 'Easy',
                      label: 'Easy'
                    },
                    {
                      value: 'Medium',
                      label: 'Medium'
                    },
                    {
                      value: 'Hard',
                      label: 'Hard'
                    }]
                    }
                    value={qDifficulty}
                    onChange={(e) => setQDifficulty(e.target.value as any)}
                    className="max-w-xs" />

                  </div>
                </CardBody>
                <CardFooter className="flex justify-between">
                  <Button
                  variant="secondary"
                  onClick={handlePrevQuestion}
                  disabled={currentQuestionIndex === 0}>

                    Previous
                  </Button>

                  {currentQuestionIndex < questions.length - 1 ?
                <Button onClick={handleNextQuestion}>Next Question</Button> :

                <Button variant="success" onClick={() => setStep(3)}>
                      Review & Publish
                    </Button>
                }
                </CardFooter>
              </Card>
            </div>
          </div>
        }

        {step === 3 &&
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Review Exam
            </h1>
            <p className="text-slate-500 mb-8">
              Double check everything before publishing.
            </p>

            <Card className="mb-8">
              <CardBody className="space-y-4">
                <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {examTitle}
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                      Based on: {selectedMaterialData?.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {useAIGeneration &&
                  <Badge variant="info">
                        <Sparkles className="h-3 w-3 mr-1" />
                        AI Generated
                      </Badge>
                  }
                    <Badge variant="primary">
                      {questions.length} Questions
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 text-center">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 uppercase">
                      Questions
                    </p>
                    <p className="font-bold text-slate-900">
                      {questions.length}
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 uppercase">
                      Time Limit
                    </p>
                    <p className="font-bold text-slate-900">{timeLimit} mins</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 uppercase">
                      Pass Mark
                    </p>
                    <p className="font-bold text-slate-900">75%</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 uppercase">
                      Difficulty
                    </p>
                    <p className="font-bold text-slate-900">{difficulty}</p>
                  </div>
                </div>
              </CardBody>
            </Card>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Question Preview</h3>
                <span className="text-sm text-slate-500">
                  Showing first 10 of {questions.length}
                </span>
              </div>
              {questions.slice(0, 10).map((q, i) =>
            <Card key={i} className="opacity-80 hover:opacity-100">
                  <CardBody className="p-4">
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-sm text-slate-500">
                        Q{i + 1}
                      </span>
                      <Badge variant="neutral" className="scale-90">
                        {q.difficulty}
                      </Badge>
                    </div>
                    <p className="font-medium text-slate-900 mb-2">
                      {q.text || 'Untitled Question'}
                    </p>
                    <p className="text-sm text-emerald-600">
                      Answer: {q.options[q.correctAnswer] || 'Not selected'}
                    </p>
                  </CardBody>
                </Card>
            )}
              {questions.length > 10 &&
            <p className="text-center text-sm text-slate-500 py-4">
                  ... and {questions.length - 10} more questions
                </p>
            }
            </div>

            <div className="flex justify-end gap-4">
              <Button variant="secondary" onClick={() => setStep(2)}>
                Edit Questions
              </Button>
              <Button onClick={handlePublish} isLoading={isLoading}>
                Publish Exam
              </Button>
            </div>
          </div>
        }
      </div>
    </div>);

}
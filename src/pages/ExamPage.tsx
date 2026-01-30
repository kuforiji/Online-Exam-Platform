import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Progress } from '../components/ui/Progress';
import { Timer } from '../components/exam/Timer';
import { QuestionCard } from '../components/exam/QuestionCard';
import { Card, CardBody } from '../components/ui/Card';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  CheckCircle } from
'lucide-react';
export function ExamPage() {
  const { activeExam, submitExam, navigateTo } = useApp();
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<
    {
      questionId: string;
      selectedOption: number;
    }[]>(
    []);
  const [startTime] = useState(Date.now());
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  useEffect(() => {
    if (!activeExam) {
      navigateTo('dashboard');
    }
  }, [activeExam, navigateTo]);
  if (!activeExam) return null;
  const currentQuestion = activeExam.questions[currentQIndex];
  const currentAnswer = answers.find(
    (a) => a.questionId === currentQuestion.id
  )?.selectedOption;
  const handleOptionSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    const existingIndex = newAnswers.findIndex(
      (a) => a.questionId === currentQuestion.id
    );
    if (existingIndex >= 0) {
      newAnswers[existingIndex].selectedOption = optionIndex;
    } else {
      newAnswers.push({
        questionId: currentQuestion.id,
        selectedOption: optionIndex
      });
    }
    setAnswers(newAnswers);
  };
  const handleNext = () => {
    if (currentQIndex < activeExam.questions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      window.scrollTo(0, 0);
    } else {
      setShowSubmitModal(true);
    }
  };
  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex((prev) => prev - 1);
      window.scrollTo(0, 0);
    }
  };
  const handleTimeUp = () => {
    handleSubmit();
  };
  const handleSubmit = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    submitExam(activeExam.id, answers, timeSpent);
  };
  const answeredCount = answers.length;
  const totalCount = activeExam.questions.length;
  const progress = answeredCount / totalCount * 100;
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="font-bold text-slate-900 hidden sm:inline">
              {activeExam.title}
            </span>
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <span className="text-sm text-slate-500">
              Question{' '}
              <span className="font-bold text-slate-900">
                {currentQIndex + 1}
              </span>{' '}
              of {totalCount}
            </span>
          </div>
          <Timer
            durationMinutes={activeExam.timeLimit}
            onTimeUp={handleTimeUp} />

        </div>
        <Progress
          value={progress}
          className="h-1 rounded-none"
          showValue={false} />

      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQIndex + 1}
          totalQuestions={totalCount}
          selectedOption={currentAnswer}
          onOptionSelect={handleOptionSelect} />

      </main>

      {/* Footer Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-40">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <Button
            variant="secondary"
            onClick={handlePrev}
            disabled={currentQIndex === 0}
            className="w-32">

            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          <div className="flex gap-2">
            {/* Mobile indicator dots could go here */}
          </div>

          <Button
            variant={currentQIndex === totalCount - 1 ? 'primary' : 'secondary'}
            onClick={handleNext}
            className="w-32">

            {currentQIndex === totalCount - 1 ? 'Submit' : 'Next'}
            {currentQIndex !== totalCount - 1 &&
            <ChevronRight className="h-4 w-4 ml-2" />
            }
          </Button>
        </div>
      </footer>

      {/* Submit Modal */}
      {showSubmitModal &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in">
          <Card className="w-full max-w-md shadow-2xl">
            <CardBody className="p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Ready to submit?
              </h2>

              {answeredCount < totalCount ?
            <div className="bg-amber-50 text-amber-800 p-4 rounded-lg mb-6 text-sm flex items-start text-left">
                  <AlertTriangle className="h-5 w-5 mr-3 flex-shrink-0" />
                  <p>
                    You have answered <strong>{answeredCount}</strong> out of{' '}
                    <strong>{totalCount}</strong> questions. Unanswered
                    questions will be marked as incorrect.
                  </p>
                </div> :

            <p className="text-slate-500 mb-8">
                  You have answered all questions. Once submitted, you cannot
                  change your answers.
                </p>
            }

              <div className="grid grid-cols-2 gap-4">
                <Button
                variant="secondary"
                onClick={() => setShowSubmitModal(false)}>

                  Go Back
                </Button>
                <Button onClick={handleSubmit}>Submit Exam</Button>
              </div>
            </CardBody>
          </Card>
        </div>
      }
    </div>);

}
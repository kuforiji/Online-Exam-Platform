import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { OptionButton } from '../components/exam/OptionButton';
import { ArrowLeft, CheckCircle2, XCircle, Info } from 'lucide-react';
export function ReviewPage() {
  const { activeResult, exams, navigateTo } = useApp();
  const [currentQIndex, setCurrentQIndex] = useState(0);
  if (!activeResult) {
    navigateTo('dashboard');
    return null;
  }
  const exam = exams.find((e) => e.id === activeResult.examId);
  if (!exam) return null;
  const question = exam.questions[currentQIndex];
  const userAnswer = activeResult.answers.find(
    (a) => a.questionId === question.id
  )?.selectedOption;
  const isCorrect = userAnswer === question.correctAnswer;
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => navigateTo('result')}
            className="flex items-center text-slate-500 hover:text-slate-900 transition-colors">

            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Results
          </button>
          <div className="font-bold text-slate-900">
            Reviewing: {exam.title}
          </div>
          <Badge variant={activeResult.passed ? 'success' : 'error'}>
            Score: {activeResult.score}%
          </Badge>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 no-scrollbar">
          {exam.questions.map((q, idx) => {
            const ans = activeResult.answers.find((a) => a.questionId === q.id);
            const correct = ans?.selectedOption === q.correctAnswer;
            return (
              <button
                key={idx}
                onClick={() => setCurrentQIndex(idx)}
                className={`
                  flex-shrink-0 w-10 h-10 rounded-lg font-bold text-sm flex items-center justify-center transition-all
                  ${currentQIndex === idx ? 'ring-2 ring-blue-600 ring-offset-2' : 'opacity-80 hover:opacity-100'}
                  ${correct ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}
                `}>

                {idx + 1}
              </button>);

          })}
        </div>

        <Card>
          <CardBody className="p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-medium text-slate-500">
                Question {currentQIndex + 1}
              </span>
              {isCorrect ?
              <Badge variant="success" className="pl-1 pr-2">
                  <CheckCircle2 className="h-3 w-3 mr-1" /> Correct
                </Badge> :

              <Badge variant="error" className="pl-1 pr-2">
                  <XCircle className="h-3 w-3 mr-1" /> Incorrect
                </Badge>
              }
            </div>

            <h2 className="text-xl font-bold text-slate-900 mb-8">
              {question.text}
            </h2>

            <div className="space-y-3 mb-8">
              {question.options.map((opt, idx) =>
              <OptionButton
                key={idx}
                optionKey={['A', 'B', 'C', 'D'][idx]}
                text={opt}
                selected={userAnswer === idx}
                correct={question.correctAnswer === idx}
                wrong={
                userAnswer === idx && userAnswer !== question.correctAnswer
                }
                disabled />

              )}
            </div>

            {question.explanation &&
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="flex items-center font-bold text-blue-800 mb-2">
                  <Info className="h-5 w-5 mr-2" />
                  Explanation
                </h3>
                <p className="text-blue-900/80 text-sm leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            }
          </CardBody>
        </Card>

        <div className="flex justify-between mt-8">
          <Button
            variant="secondary"
            onClick={() => setCurrentQIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentQIndex === 0}>

            Previous Question
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
            setCurrentQIndex((prev) =>
            Math.min(exam.questions.length - 1, prev + 1)
            )
            }
            disabled={currentQIndex === exam.questions.length - 1}>

            Next Question
          </Button>
        </div>
      </div>
    </div>);

}
import React from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import {
  Clock,
  HelpCircle,
  Trophy,
  AlertTriangle,
  ArrowLeft } from
'lucide-react';
export function ExamIntroPage() {
  const { activeExam, navigateTo } = useApp();
  if (!activeExam) {
    navigateTo('dashboard');
    return null;
  }
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <button
          onClick={() => navigateTo('dashboard')}
          className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors">

          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </button>

        <Card className="overflow-hidden shadow-xl">
          <div className="bg-blue-600 p-8 text-center text-white">
            <h1 className="text-3xl font-bold mb-2">{activeExam.title}</h1>
            <p className="text-blue-100">
              Read the instructions carefully before starting.
            </p>
          </div>

          <CardBody className="p-8">
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-slate-50 rounded-xl">
                <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-slate-500">Time Limit</p>
                <p className="font-bold text-slate-900">
                  {activeExam.timeLimit} mins
                </p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-xl">
                <HelpCircle className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-slate-500">Questions</p>
                <p className="font-bold text-slate-900">
                  {activeExam.questionCount}
                </p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-xl">
                <Trophy className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-sm text-slate-500">Pass Mark</p>
                <p className="font-bold text-slate-900">
                  {activeExam.passMark}%
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 mb-8">
              <h3 className="flex items-center font-bold text-amber-800 mb-3">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Exam Rules
              </h3>
              <ul className="space-y-2 text-sm text-amber-900/80 list-disc list-inside">
                <li>Once you start, the timer cannot be paused.</li>
                <li>You must answer all questions to submit.</li>
                <li>Do not refresh the page during the exam.</li>
                <li>Results will be shown immediately after submission.</li>
              </ul>
            </div>

            <Button
              size="lg"
              fullWidth
              onClick={() => navigateTo('exam-taking')}
              className="h-14 text-lg">

              Start Exam Now
            </Button>
          </CardBody>
        </Card>
      </div>
    </div>);

}
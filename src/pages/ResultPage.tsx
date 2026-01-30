import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import {
  Trophy,
  XCircle,
  CheckCircle,
  Clock,
  RotateCcw,
  LayoutDashboard,
  Eye } from
'lucide-react';
import confetti from 'canvas-confetti';
export function ResultPage() {
  const { activeResult, navigateTo } = useApp();
  useEffect(() => {
    if (!activeResult) {
      navigateTo('dashboard');
      return;
    }
    if (activeResult.passed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: {
          y: 0.6
        },
        colors: ['#2563eb', '#10b981', '#f59e0b']
      });
    }
  }, [activeResult, navigateTo]);
  if (!activeResult) return null;
  const correctCount = Math.round(
    activeResult.score / 100 * activeResult.answers.length
  );
  const wrongCount = activeResult.answers.length - correctCount;
  const minutes = Math.floor(activeResult.timeSpent / 60);
  const seconds = activeResult.timeSpent % 60;
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="overflow-hidden shadow-xl mb-8">
          <div
            className={`
            p-12 text-center text-white relative overflow-hidden
            ${activeResult.passed ? 'bg-emerald-600' : 'bg-rose-600'}
          `}>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />

            <div className="relative z-10">
              <div className="inline-flex p-4 rounded-full bg-white/20 backdrop-blur-sm mb-6">
                {activeResult.passed ?
                <Trophy className="h-12 w-12 text-white" /> :

                <XCircle className="h-12 w-12 text-white" />
                }
              </div>

              <h1 className="text-4xl font-bold mb-2">
                {activeResult.passed ? 'Congratulations!' : 'Keep Practicing!'}
              </h1>
              <p className="text-white/80 text-lg mb-8">
                {activeResult.passed ?
                'You successfully passed the exam.' :
                "You didn't meet the pass mark this time."}
              </p>

              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-white text-slate-900 shadow-lg">
                <div className="text-center">
                  <span className="block text-3xl font-bold">
                    {activeResult.score}%
                  </span>
                  <span className="text-xs font-bold text-slate-400 uppercase">
                    Score
                  </span>
                </div>
              </div>
            </div>
          </div>

          <CardBody className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="p-4 bg-slate-50 rounded-xl text-center">
                <CheckCircle className="h-5 w-5 text-emerald-500 mx-auto mb-2" />
                <p className="text-xs text-slate-500 uppercase">Correct</p>
                <p className="font-bold text-lg text-slate-900">
                  {correctCount}
                </p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-center">
                <XCircle className="h-5 w-5 text-rose-500 mx-auto mb-2" />
                <p className="text-xs text-slate-500 uppercase">Wrong</p>
                <p className="font-bold text-lg text-slate-900">{wrongCount}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-center">
                <Clock className="h-5 w-5 text-blue-500 mx-auto mb-2" />
                <p className="text-xs text-slate-500 uppercase">Time</p>
                <p className="font-bold text-lg text-slate-900">
                  {minutes}m {seconds}s
                </p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-center">
                <Trophy className="h-5 w-5 text-amber-500 mx-auto mb-2" />
                <p className="text-xs text-slate-500 uppercase">Pass Mark</p>
                <p className="font-bold text-lg text-slate-900">75%</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => navigateTo('review')}>

                <Eye className="h-4 w-4 mr-2" />
                Review Answers
              </Button>
              <Button
                className="flex-1"
                onClick={() => navigateTo('dashboard')}>

                <LayoutDashboard className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>);

}
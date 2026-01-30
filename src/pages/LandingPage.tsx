import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Smartphone,
  Award,
  BookOpen,
  Layers } from
'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
export function LandingPage() {
  const { navigateTo } = useApp();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
              The smartest way to test knowledge
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              Upload materials.
              <br />
              <span className="text-blue-600">Create exams.</span>
              <br />
              Get results.
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
              Transform your study materials into interactive exams in seconds.
              Perfect for students, teachers, and lifelong learners.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Button
                size="lg"
                onClick={() => navigateTo('auth')}
                className="w-full sm:w-auto px-8">

                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto px-8">

                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Everything you need to ace it
            </h2>
            <p className="text-lg text-slate-600">
              Powerful features designed for effective learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
            {
              icon: <Layers className="h-6 w-6 text-blue-600" />,
              title: 'MCQ Exams',
              desc: 'Create multiple choice questions easily from your materials.'
            },
            {
              icon: <Zap className="h-6 w-6 text-amber-500" />,
              title: 'Instant Grading',
              desc: 'Get immediate feedback and detailed scoring after submission.'
            },
            {
              icon: <Award className="h-6 w-6 text-emerald-500" />,
              title: '75% Pass Mark',
              desc: 'Clear standards for success to ensure mastery of the subject.'
            },
            {
              icon: <Smartphone className="h-6 w-6 text-purple-500" />,
              title: 'Mobile Friendly',
              desc: 'Take exams anywhere, anytime on any device.'
            }].
            map((feature, i) =>
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">

                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                From PDF to Exam in minutes
              </h2>
              <div className="space-y-8">
                {[
                {
                  step: '01',
                  title: 'Upload Material',
                  desc: 'Drag and drop your PDFs, Docs, or text files.'
                },
                {
                  step: '02',
                  title: 'Generate Questions',
                  desc: 'Our system helps you create relevant questions based on content.'
                },
                {
                  step: '03',
                  title: 'Test Yourself',
                  desc: 'Take the exam and get instant graded results.'
                }].
                map((item, i) =>
                <div key={i} className="flex gap-4">
                    <span className="text-4xl font-bold text-slate-100">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-purple-100 rounded-3xl transform rotate-3"></div>
              <div className="relative bg-white border border-slate-200 rounded-3xl shadow-xl p-8">
                <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                  <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                  <div className="mt-8 space-y-3">
                    <div className="p-3 border border-blue-500 bg-blue-50 rounded-lg flex justify-between items-center">
                      <span className="text-sm font-medium text-blue-900">
                        Mitochondria
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="p-3 border border-slate-200 rounded-lg">
                      <span className="text-sm text-slate-500">Nucleus</span>
                    </div>
                    <div className="p-3 border border-slate-200 rounded-lg">
                      <span className="text-sm text-slate-500">Ribosome</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to master your subjects?
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Join thousands of students using ExamForge to improve their grades.
          </p>
          <Button
            size="lg"
            onClick={() => navigateTo('auth')}
            className="bg-blue-600 hover:bg-blue-500 text-white border-none px-8">

            Start Creating Exams
          </Button>
        </div>
      </section>
    </div>);

}
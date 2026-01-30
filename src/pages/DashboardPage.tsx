import React from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import {
  PlusCircle,
  Upload,
  FileText,
  BookOpen,
  Trophy,
  ArrowRight,
  Clock } from
'lucide-react';
export function DashboardPage() {
  const { currentUser, materials, exams, results, navigateTo } = useApp();
  // Calculate stats
  const totalMaterials = materials.length;
  const totalExams = exams.length;
  const examsTaken = results.length;
  const avgScore =
  results.length > 0 ?
  Math.round(
    results.reduce((acc, curr) => acc + curr.score, 0) / results.length
  ) :
  0;
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, {currentUser?.name.split(' ')[0]}!
            </h1>
            <p className="text-slate-500">
              Here's what's happening with your learning.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => navigateTo('upload')}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Material
            </Button>
            <Button onClick={() => navigateTo('create-exam')}>
              <PlusCircle className="h-4 w-4 mr-2" />
              Create Exam
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
          {
            label: 'Materials',
            value: totalMaterials,
            icon: <FileText className="h-5 w-5 text-blue-600" />,
            bg: 'bg-blue-50'
          },
          {
            label: 'Created Exams',
            value: totalExams,
            icon: <BookOpen className="h-5 w-5 text-purple-600" />,
            bg: 'bg-purple-50'
          },
          {
            label: 'Exams Taken',
            value: examsTaken,
            icon: <Clock className="h-5 w-5 text-amber-600" />,
            bg: 'bg-amber-50'
          },
          {
            label: 'Avg Score',
            value: `${avgScore}%`,
            icon: <Trophy className="h-5 w-5 text-emerald-600" />,
            bg: 'bg-emerald-50'
          }].
          map((stat, i) =>
          <Card key={i} className="border-none shadow-sm">
              <CardBody className="p-4 flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>{stat.icon}</div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                </div>
              </CardBody>
            </Card>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Results - Takes up 1 column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Recent Results
              </h2>
            </div>

            {results.length === 0 ?
            <Card className="bg-slate-50 border-dashed">
                <CardBody className="text-center py-8">
                  <Trophy className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">No exams taken yet</p>
                </CardBody>
              </Card> :

            <div className="space-y-3">
                {results.map((result) =>
              <Card key={result.id} hoverable onClick={() => {}}>
                    <CardBody className="p-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-slate-900 line-clamp-1">
                          {result.examTitle}
                        </h3>
                        <p className="text-xs text-slate-500">{result.date}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-lg font-bold text-slate-900">
                          {result.score}%
                        </span>
                        <Badge variant={result.passed ? 'success' : 'error'}>
                          {result.passed ? 'PASS' : 'FAIL'}
                        </Badge>
                      </div>
                    </CardBody>
                  </Card>
              )}
              </div>
            }
          </div>

          {/* Main Content - Takes up 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Your Exams */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900">Your Exams</h2>
                <Button variant="ghost" size="sm" className="text-blue-600">
                  View All
                </Button>
              </div>

              {exams.length === 0 ?
              <Card className="bg-slate-50 border-dashed">
                  <CardBody className="text-center py-12">
                    <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">
                      No exams created yet
                    </h3>
                    <p className="text-slate-500 mb-6">
                      Create your first exam from your uploaded materials
                    </p>
                    <Button onClick={() => navigateTo('create-exam')}>
                      Create Exam
                    </Button>
                  </CardBody>
                </Card> :

              <div className="grid sm:grid-cols-2 gap-4">
                  {exams.map((exam) =>
                <Card key={exam.id} className="flex flex-col h-full">
                      <CardBody className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <Badge
                        variant={
                        exam.difficulty === 'Easy' ?
                        'success' :
                        exam.difficulty === 'Medium' ?
                        'warning' :
                        'error'
                        }>

                            {exam.difficulty}
                          </Badge>
                          <span className="text-xs text-slate-500">
                            {exam.questionCount} Qs
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2 line-clamp-2">
                          {exam.title}
                        </h3>
                        <div className="flex items-center text-xs text-slate-500 space-x-3 mb-4">
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" /> {exam.timeLimit}m
                          </span>
                          <span className="flex items-center">
                            <Trophy className="h-3 w-3 mr-1" /> Pass:{' '}
                            {exam.passMark}%
                          </span>
                        </div>
                      </CardBody>
                      <div className="p-4 bg-slate-50 border-t border-slate-100 mt-auto">
                        <Button
                      fullWidth
                      size="sm"
                      onClick={() => {
                        // In a real app, this would go to exam intro
                        // For now we use the context function
                        const { startExam } = useApp();
                        startExam(exam.id);
                      }}>

                          Take Exam
                        </Button>
                      </div>
                    </Card>
                )}
                </div>
              }
            </section>

            {/* Your Materials */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Uploaded Materials
                </h2>
                <Button variant="ghost" size="sm" className="text-blue-600">
                  View All
                </Button>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">

                        Name
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden sm:table-cell">

                        Subject
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden sm:table-cell">

                        Date
                      </th>
                      <th scope="col" className="relative px-6 py-3">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {materials.map((material) =>
                    <tr
                      key={material.id}
                      className="hover:bg-slate-50 transition-colors">

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                              <FileText className="h-4 w-4" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-slate-900">
                                {material.title}
                              </div>
                              <div className="text-xs text-slate-500 sm:hidden">
                                {material.subject}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                            {material.subject}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 hidden sm:table-cell">
                          {material.uploadDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900">
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>);

}
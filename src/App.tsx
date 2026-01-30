import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { UploadMaterialPage } from './pages/UploadMaterialPage';
import { CreateExamPage } from './pages/CreateExamPage';
import { ExamIntroPage } from './pages/ExamIntroPage';
import { ExamPage } from './pages/ExamPage';
import { ResultPage } from './pages/ResultPage';
import { ReviewPage } from './pages/ReviewPage';
function AppContent() {
  const { currentView } = useApp();
  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
      case 'auth':
        return <AuthPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'upload':
        return <UploadMaterialPage />;
      case 'create-exam':
        return <CreateExamPage />;
      case 'exam-intro':
        return <ExamIntroPage />;
      case 'exam-taking':
        return <ExamPage />;
      case 'result':
        return <ResultPage />;
      case 'review':
        return <ReviewPage />;
      default:
        return <LandingPage />;
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header is shown on most pages, but maybe hidden on exam taking for focus */}
      {currentView !== 'exam-taking' && <Header />}

      <main className="animate-in fade-in duration-300">{renderView()}</main>
    </div>);

}
export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>);

}
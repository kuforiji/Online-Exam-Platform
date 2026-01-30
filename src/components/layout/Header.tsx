import React, { useState } from 'react';
import {
  GraduationCap,
  Menu,
  X,
  LogOut,
  User,
  LayoutDashboard,
  Upload,
  PlusCircle } from
'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';
export function Header() {
  const { currentUser, logout, navigateTo, currentView } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleNav = (view: any) => {
    navigateTo(view);
    setMobileMenuOpen(false);
  };
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => handleNav(currentUser ? 'dashboard' : 'landing')}>

            <div className="bg-blue-600 p-1.5 rounded-lg mr-2">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              ExamForge
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {currentUser ?
            <>
                <Button
                variant="ghost"
                onClick={() => handleNav('dashboard')}
                className={currentView === 'dashboard' ? 'bg-slate-100' : ''}>

                  Dashboard
                </Button>
                <Button
                variant="ghost"
                onClick={() => handleNav('upload')}
                className={currentView === 'upload' ? 'bg-slate-100' : ''}>

                  Upload
                </Button>
                <div className="h-6 w-px bg-slate-200 mx-2" />
                <div className="flex items-center space-x-3">
                  <div className="text-sm text-right hidden lg:block">
                    <p className="font-medium text-slate-900">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {currentUser.email}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={logout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </> :

            <>
                <Button variant="ghost" onClick={() => handleNav('landing')}>
                  Features
                </Button>
                <Button variant="primary" onClick={() => handleNav('auth')}>
                  Sign In
                </Button>
              </>
            }
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none">

              {mobileMenuOpen ?
              <X className="h-6 w-6" /> :

              <Menu className="h-6 w-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen &&
      <div className="md:hidden border-t border-slate-200 bg-white absolute w-full shadow-lg animate-in slide-in-from-top-2">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {currentUser ?
          <>
                <div className="flex items-center px-3 py-3 mb-4 bg-slate-50 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {currentUser.email}
                    </p>
                  </div>
                </div>
                <Button
              variant="ghost"
              fullWidth
              className="justify-start"
              onClick={() => handleNav('dashboard')}>

                  <LayoutDashboard className="h-4 w-4 mr-3" />
                  Dashboard
                </Button>
                <Button
              variant="ghost"
              fullWidth
              className="justify-start"
              onClick={() => handleNav('upload')}>

                  <Upload className="h-4 w-4 mr-3" />
                  Upload Material
                </Button>
                <Button
              variant="ghost"
              fullWidth
              className="justify-start"
              onClick={() => handleNav('create-exam')}>

                  <PlusCircle className="h-4 w-4 mr-3" />
                  Create Exam
                </Button>
                <div className="border-t border-slate-100 my-2" />
                <Button variant="secondary" fullWidth onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </> :

          <div className="space-y-3 pt-2">
                <Button
              variant="ghost"
              fullWidth
              onClick={() => handleNav('landing')}>

                  Features
                </Button>
                <Button
              variant="primary"
              fullWidth
              onClick={() => handleNav('auth')}>

                  Sign In
                </Button>
              </div>
          }
          </div>
        </div>
      }
    </header>);

}
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Tabs } from '../components/ui/Tabs';
import { Mail, Lock, User, GraduationCap } from 'lucide-react';
export function AuthPage() {
  const { login } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      login('user@example.com', 'Alex Student');
      setIsLoading(false);
    }, 1000);
  };
  const LoginForm = () =>
  <form onSubmit={handleLogin} className="space-y-4 pt-4">
      <Input
      label="Email Address"
      type="email"
      placeholder="you@example.com"
      icon={<Mail className="h-4 w-4" />}
      required />

      <Input
      label="Password"
      type="password"
      placeholder="••••••••"
      icon={<Lock className="h-4 w-4" />}
      required />

      <div className="flex justify-end">
        <a
        href="#"
        className="text-sm text-blue-600 hover:text-blue-700 font-medium">

          Forgot password?
        </a>
      </div>
      <Button type="submit" fullWidth isLoading={isLoading} size="lg">
        Sign In
      </Button>
    </form>;

  const SignupForm = () =>
  <form onSubmit={handleLogin} className="space-y-4 pt-4">
      <Input
      label="Full Name"
      placeholder="John Doe"
      icon={<User className="h-4 w-4" />}
      required />

      <Input
      label="Email Address"
      type="email"
      placeholder="you@example.com"
      icon={<Mail className="h-4 w-4" />}
      required />

      <Input
      label="Password"
      type="password"
      placeholder="Create a password"
      icon={<Lock className="h-4 w-4" />}
      required />

      <Button type="submit" fullWidth isLoading={isLoading} size="lg">
        Create Account
      </Button>
    </form>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-xl mb-4 shadow-lg shadow-blue-200">
          <GraduationCap className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome to ExamForge
        </h1>
        <p className="text-slate-500 mt-2">
          Your personal exam creation assistant
        </p>
      </div>

      <Card className="w-full max-w-md shadow-xl border-slate-200/60">
        <CardBody className="p-8">
          <Tabs
            tabs={[
            {
              id: 'login',
              label: 'Sign In',
              content: <LoginForm />
            },
            {
              id: 'signup',
              label: 'Create Account',
              content: <SignupForm />
            }]
            } />


          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-center text-sm text-slate-500 mb-4">
              Or continue with
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="secondary" type="button">
                Google
              </Button>
              <Button variant="secondary" type="button">
                GitHub
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      <p className="mt-8 text-center text-sm text-slate-400">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>);

}
'use client';

import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import AuthBrandPanel from './AuthBrandPanel';
import DemoCredentials from './DemoCredentials';

export type AuthRole = 'school_admin' | 'super_admin' | 'teacher' | 'parent' | 'student';

export interface DemoCredential {
  role: AuthRole;
  label: string;
  email: string;
  password: string;
}

export const demoCredentials: DemoCredential[] = [
  { role: 'school_admin', label: 'School Admin', email: 'admin@springdale.inkaa.in', password: 'Spring@2025' },
  { role: 'super_admin', label: 'Super Admin', email: 'root@inkaa.campus', password: 'Inkaa@Root1' },
  { role: 'teacher', label: 'Teacher', email: 'teacher@springdale.inkaa.in', password: 'Teacher@123' },
  { role: 'parent', label: 'Parent', email: 'parent@springdale.inkaa.in', password: 'Parent@123' },
  { role: 'student', label: 'Student', email: 'student@springdale.inkaa.in', password: 'Student@123' },
];

export default function AuthScreen() {
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [prefillEmail, setPrefillEmail] = useState('');
  const [prefillPassword, setPrefillPassword] = useState('');

  const handleCredentialFill = (email: string, password: string) => {
    setPrefillEmail(email);
    setPrefillPassword(password);
    setTab('login');
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Brand panel — hidden on mobile */}
      <AuthBrandPanel />

      {/* Form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:px-12 xl:px-16 min-h-screen overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center">
              <span className="text-white font-800 text-base">I</span>
            </div>
            <div>
              <span className="font-800 text-base text-foreground block leading-tight">Inkaa Campus</span>
              <span className="text-xs text-muted-foreground">AI-Powered School ERP</span>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="flex bg-muted rounded-xl p-1 mb-8">
            <button
              onClick={() => setTab('login')}
              className={`flex-1 py-2.5 text-sm font-600 rounded-lg transition-all duration-200 ${
                tab === 'login' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setTab('signup')}
              className={`flex-1 py-2.5 text-sm font-600 rounded-lg transition-all duration-200 ${
                tab === 'signup' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Create Account
            </button>
          </div>

          {tab === 'login' ? (
            <LoginForm prefillEmail={prefillEmail} prefillPassword={prefillPassword} />
          ) : (
            <SignupForm onSwitchToLogin={() => setTab('login')} />
          )}

          <DemoCredentials onFill={handleCredentialFill} />
        </div>
      </div>
    </div>
  );
}
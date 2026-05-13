import React from 'react';
import { BrainCircuit, BarChart3, Users, Shield, Zap, CheckCircle } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const features = [
  { id: 'feat-ai', icon: BrainCircuit, text: 'AI-powered insights & analytics' },
  { id: 'feat-analytics', icon: BarChart3, text: 'Real-time attendance & fee dashboards' },
  { id: 'feat-students', icon: Users, text: 'Manage 10,000+ students effortlessly' },
  { id: 'feat-secure', icon: Shield, text: 'Role-based access & data security' },
  { id: 'feat-fast', icon: Zap, text: 'Lightning-fast mobile-first experience' },
];

const stats = [
  { id: 'stat-schools', value: '1,200+', label: 'Institutions' },
  { id: 'stat-students', value: '8.4L+', label: 'Students' },
  { id: 'stat-uptime', value: '99.9%', label: 'Uptime' },
];

export default function AuthBrandPanel() {
  return (
    <div className="hidden lg:flex flex-col w-[480px] xl:w-[520px] flex-shrink-0 gradient-dark relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #FF3B30, transparent)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, #FF6B60, transparent)', transform: 'translate(-30%, 30%)' }} />
      <div className="relative z-10 flex flex-col h-full px-10 py-12">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center shadow-lg">
            <span className="text-white font-800 text-lg">I</span>
          </div>
          <div>
            <span className="font-800 text-xl text-white block leading-tight">Inkaa Campus</span>
            <span className="text-xs text-white/50">AI-Powered School ERP</span>
          </div>
        </div>

        {/* Headline */}
        <div className="mb-10">
          <h1 className="text-3xl xl:text-4xl font-800 text-white leading-tight mb-4 text-balance">
            Run your institution from one AI-powered dashboard.
          </h1>
          <p className="text-white/60 text-base leading-relaxed">
            Admissions to analytics — all in one place. Trusted by 1,200+ schools across India.
          </p>
        </div>

        {/* Features list */}
        <div className="space-y-4 mb-10">
          {features?.map((f) => {
            const Icon = f?.icon;
            return (
              <div key={f?.id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-primary" />
                </div>
                <span className="text-white/80 text-sm">{f?.text}</span>
                <CheckCircle size={14} className="ml-auto text-green-400 flex-shrink-0" />
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-auto">
          <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
            {stats?.map((s) => (
              <div key={s?.id} className="text-center">
                <p className="text-2xl font-800 text-white font-mono-data">{s?.value}</p>
                <p className="text-xs text-white/50 mt-0.5">{s?.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-white/30 text-center mt-4">
            © 2025 Inkaa Technologies Pvt. Ltd. · Privacy · Terms
          </p>
        </div>
      </div>
    </div>
  );
}
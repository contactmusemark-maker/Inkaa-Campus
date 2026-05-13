import React from 'react';
import {
  UserPlus,
  CreditCard,
  UserCheck,
  AlertTriangle,
  BookOpen,
  MessageSquare,
  BrainCircuit,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const activities = [
  { id: 'act-1', icon: UserPlus, color: 'bg-purple-100 text-purple-600', text: 'New admission: Ishaan Malhotra admitted to Grade 7-B', time: '8:42 AM', category: 'Admission' },
  { id: 'act-2', icon: CreditCard, color: 'bg-green-100 text-green-600', text: '₹24,500 fee collected from Rohan Kapoor (Grade 10-A)', time: '9:15 AM', category: 'Fee' },
  { id: 'act-3', icon: AlertTriangle, color: 'bg-red-100 text-red-600', text: 'Attendance alert: 23 students absent in Grade 10-A — below 75% threshold', time: '9:30 AM', category: 'Alert' },
  { id: 'act-4', icon: UserCheck, color: 'bg-blue-100 text-blue-600', text: 'Staff attendance marked — 94/102 teachers present today', time: '9:45 AM', category: 'Staff' },
  { id: 'act-5', icon: BrainCircuit, color: 'bg-violet-100 text-violet-600', text: 'AI generated monthly performance report for Grade 9 — ready to download', time: '10:02 AM', category: 'AI' },
  { id: 'act-6', icon: BookOpen, color: 'bg-amber-100 text-amber-600', text: 'Exam scheduled: Unit Test 4 for Grade 10 on 16 May 2026', time: '10:18 AM', category: 'Exam' },
  { id: 'act-7', icon: MessageSquare, color: 'bg-teal-100 text-teal-600', text: 'Parent message from Anita Sharma regarding Priya Sharma leave request', time: '10:34 AM', category: 'Message' },
  { id: 'act-8', icon: CreditCard, color: 'bg-green-100 text-green-600', text: 'Scholarship applied: Meera Nair (Grade 9-D) — Merit scholarship ₹8,000', time: '11:05 AM', category: 'Fee' },
];

export default function ActivityFeed() {
  return (
    <div className="card-elevated p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-700 text-foreground">Today's Activity</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Live campus activity feed · 13 May 2026</p>
        </div>
        <span className="status-badge badge-active text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          Live
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {activities?.map((act) => {
          const Icon = act?.icon;
          return (
            <div key={act?.id} className="flex gap-3 p-3.5 rounded-xl bg-muted/30 hover:bg-muted/60 transition-colors cursor-pointer">
              <div className={`w-8 h-8 rounded-lg ${act?.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <Icon size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-foreground leading-relaxed">{act?.text}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] text-muted-foreground font-mono-data">{act?.time}</span>
                  <span className="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded font-500">{act?.category}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
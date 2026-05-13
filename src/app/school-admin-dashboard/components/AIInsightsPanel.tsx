'use client';

import React, { useState } from 'react';
import { BrainCircuit, AlertTriangle, TrendingDown, UserX, ChevronRight, Sparkles } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const insights = [
  {
    id: 'ai-1',
    type: 'alert',
    severity: 'high',
    title: 'Attendance Anomaly — Grade 9-B',
    description: '14 students absent 3+ consecutive days. Possible pattern detected.',
    action: 'Review Attendance',
    icon: AlertTriangle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
  {
    id: 'ai-2',
    type: 'risk',
    severity: 'medium',
    title: '8 Students at Academic Risk',
    description: 'Marks below 40% in 3+ subjects. Early intervention recommended.',
    action: 'View Students',
    icon: TrendingDown,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  {
    id: 'ai-3',
    type: 'dropout',
    severity: 'medium',
    title: 'Dropout Risk — 5 Students',
    description: 'AI model predicts 5 students may discontinue this term based on attendance + fee patterns.',
    action: 'Take Action',
    icon: UserX,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
];

export default function AIInsightsPanel() {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const visible = insights?.filter((i) => !dismissed?.has(i?.id));

  return (
    <div className="card-elevated p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
            <BrainCircuit size={16} className="text-purple-600" />
          </div>
          <div>
            <h3 className="text-sm font-700 text-foreground">AI Insights</h3>
            <p className="text-xs text-muted-foreground">3 active alerts</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Sparkles size={12} className="text-purple-500" />
          <span className="text-xs text-purple-600 font-500">Gemini AI</span>
        </div>
      </div>
      {visible?.length === 0 ? (
        <div className="text-center py-6">
          <Sparkles size={28} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm font-500 text-foreground">All clear!</p>
          <p className="text-xs text-muted-foreground mt-1">No active AI alerts right now.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible?.map((insight) => {
            const Icon = insight?.icon;
            return (
              <div
                key={insight?.id}
                className={`rounded-xl border ${insight?.border} ${insight?.bg} p-3.5 transition-all duration-200`}
              >
                <div className="flex items-start gap-2.5">
                  <Icon size={15} className={`${insight?.color} mt-0.5 flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-600 text-foreground leading-snug">{insight?.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{insight?.description}</p>
                    <div className="flex items-center gap-2 mt-2.5">
                      <button className={`flex items-center gap-1 text-xs font-600 ${insight?.color} hover:underline`}>
                        {insight?.action}
                        <ChevronRight size={11} />
                      </button>
                      <button
                        onClick={() => setDismissed((p) => new Set([...p, insight.id]))}
                        className="text-xs text-muted-foreground hover:text-foreground ml-auto"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
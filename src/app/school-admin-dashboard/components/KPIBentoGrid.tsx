'use client';

import React from 'react';
import {
  Users,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  UserCheck,
  CreditCard,
  BrainCircuit,
  GraduationCap,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Grid plan: 6 cards → grid-cols-4 → row 1: hero (span 2) + 2 regular = 4 cols
//                                      row 2: 3 regular + 1 regular = 4 cols

interface KPICardData {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  change?: { value: string; positive: boolean };
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  cardTint?: string;
  hero?: boolean;
  alert?: boolean;
  description?: string;
}

const kpiCards: KPICardData[] = [
  {
    id: 'kpi-attendance',
    label: "Today's Attendance",
    value: '87.4%',
    subValue: '1,943 / 2,224 present',
    change: { value: '-3.2% vs yesterday', positive: false },
    icon: UserCheck,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    cardTint: 'bg-blue-50/40',
    hero: true,
  },
  {
    id: 'kpi-fee',
    label: 'Fee Collection Rate',
    value: '73.8%',
    subValue: '₹18.4L of ₹24.9L',
    change: { value: '+4.1% this month', positive: true },
    icon: CreditCard,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    id: 'kpi-students',
    label: 'Active Students',
    value: '2,224',
    subValue: '+18 admissions this month',
    change: { value: '+18 this month', positive: true },
    icon: GraduationCap,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    id: 'kpi-staff',
    label: 'Staff Present Today',
    value: '94 / 102',
    subValue: '92.2% attendance',
    change: { value: '8 on leave', positive: false },
    icon: Users,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
  },
  {
    id: 'kpi-defaulters',
    label: 'Fee Defaulters',
    value: '127',
    subValue: '₹6.5L outstanding',
    description: 'Requires immediate follow-up',
    icon: AlertTriangle,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    cardTint: 'bg-red-50/60',
    alert: true,
  },
  {
    id: 'kpi-ai',
    label: 'AI Insights Active',
    value: '3 Alerts',
    subValue: '2 anomalies detected',
    change: { value: 'New since yesterday', positive: false },
    icon: BrainCircuit,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    cardTint: 'bg-amber-50/40',
  },
];

function KPICard({ card, className = '' }: { card: KPICardData; className?: string }) {
  const Icon = card.icon;
  return (
    <div
      className={`card-elevated card-hover p-5 flex flex-col gap-3 ${card.cardTint || ''} ${card.alert ? 'border-red-200' : ''} ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon size={20} className={card.iconColor} />
        </div>
        {card.alert && (
          <span className="status-badge badge-defaulter text-[10px]">
            <AlertTriangle size={10} />
            Action Needed
          </span>
        )}
      </div>
      <div>
        <p className="text-xs font-500 text-muted-foreground tracking-wide uppercase mb-1">{card.label}</p>
        <p className="text-3xl font-800 text-foreground font-mono-data leading-none">{card.value}</p>
        {card.subValue && (
          <p className="text-xs text-muted-foreground mt-1.5">{card.subValue}</p>
        )}
      </div>
      {(card.change || card.description) && (
        <div className="mt-auto pt-2 border-t border-border/50">
          {card.change && (
            <div className={`flex items-center gap-1 text-xs font-500 ${card.change.positive ? 'text-green-600' : 'text-red-500'}`}>
              {card.change.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {card.change.value}
            </div>
          )}
          {card.description && !card.change && (
            <p className="text-xs text-red-600 font-500">{card.description}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function KPIBentoGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {/* Hero card — spans 2 cols */}
      <KPICard card={kpiCards[0]} className="lg:col-span-2" />
      {/* Regular cards */}
      {kpiCards.slice(1).map((card) => (
        <KPICard key={card.id} card={card} />
      ))}
    </div>
  );
}
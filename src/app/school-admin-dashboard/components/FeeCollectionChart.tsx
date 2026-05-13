'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

// BACKEND INTEGRATION POINT: GET /api/analytics/fee-collection?period=monthly
const feeData = [
  { month: 'Dec', collected: 14.2, target: 22.0, defaulters: 7.8 },
  { month: 'Jan', collected: 19.8, target: 22.0, defaulters: 2.2 },
  { month: 'Feb', collected: 21.3, target: 22.0, defaulters: 0.7 },
  { month: 'Mar', collected: 16.4, target: 24.0, defaulters: 7.6 },
  { month: 'Apr', collected: 20.1, target: 24.0, defaulters: 3.9 },
  { month: 'May', collected: 18.4, target: 24.9, defaulters: 6.5 },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{value: number; name: string; color: string}>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-elevated px-4 py-3 text-sm min-w-[160px]">
      <p className="font-600 text-foreground mb-2">{label} 2026</p>
      {payload.map((p) => (
        <div key={`tt-${p.name}`} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-muted-foreground capitalize text-xs">{p.name === 'collected' ? 'Collected' : p.name === 'target' ? 'Target' : 'Outstanding'}</span>
          </div>
          <span className="font-600 text-foreground font-mono-data">₹{p.value}L</span>
        </div>
      ))}
    </div>
  );
};

export default function FeeCollectionChart() {
  return (
    <div className="card-elevated p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-700 text-foreground">Fee Collection Trend</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Monthly collected vs target · Last 6 months</p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-green-50 border border-green-200">
          <TrendingUp size={13} className="text-green-600" />
          <span className="text-xs font-600 text-green-700">+4.1% MoM</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mb-4">
        {[
          { id: 'leg-collected', color: '#FF3B30', label: 'Collected' },
          { id: 'leg-target', color: '#E5E7EF', label: 'Target' },
          { id: 'leg-outstanding', color: '#FBBF24', label: 'Outstanding' },
        ].map((l) => (
          <div key={l.id} className="flex items-center gap-1.5">
            <span className="w-3 h-1.5 rounded-full" style={{ backgroundColor: l.color }} />
            <span className="text-xs text-muted-foreground">{l.label}</span>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={feeData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="gradCollected" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.18} />
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="gradTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--border)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="var(--border)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}L`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="target" stroke="var(--border)" strokeWidth={1.5} fill="url(#gradTarget)" strokeDasharray="4 2" />
          <Area type="monotone" dataKey="collected" stroke="var(--primary)" strokeWidth={2.5} fill="url(#gradCollected)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
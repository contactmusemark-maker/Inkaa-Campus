'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

// BACKEND INTEGRATION POINT: GET /api/analytics/class-attendance?date=today
const classData = [
  { id: 'cls-6', class: 'Gr. 6', attendance: 94 },
  { id: 'cls-7', class: 'Gr. 7', attendance: 89 },
  { id: 'cls-8', class: 'Gr. 8', attendance: 91 },
  { id: 'cls-9', class: 'Gr. 9', attendance: 76 },
  { id: 'cls-10', class: 'Gr. 10', attendance: 83 },
  { id: 'cls-11', class: 'Gr. 11', attendance: 88 },
  { id: 'cls-12', class: 'Gr. 12', attendance: 95 },
];

const getBarColor = (val: number) => {
  if (val >= 90) return '#22C55E';
  if (val >= 80) return '#FF3B30';
  return '#EF4444';
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{value: number}>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-elevated px-3 py-2 text-sm">
      <p className="font-600 text-foreground">{label}</p>
      <p className="text-muted-foreground text-xs mt-0.5">
        Attendance: <span className="font-600 text-foreground font-mono-data">{payload[0].value}%</span>
      </p>
    </div>
  );
};

export default function ClassAttendanceChart() {
  return (
    <div className="card-elevated p-5 h-full">
      <div className="mb-5">
        <h3 className="text-base font-700 text-foreground">Class-wise Attendance</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Today · All grades</p>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-1.5 rounded-full bg-green-500" />
          <span className="text-xs text-muted-foreground">≥ 90%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-1.5 rounded-full bg-red-500" />
          <span className="text-xs text-muted-foreground">Below 90%</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={classData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }} barSize={20}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" horizontal vertical={false} />
          <XAxis dataKey="class" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
          <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
          <Bar dataKey="attendance" radius={[4, 4, 0, 0]}>
            {classData.map((entry) => (
              <Cell key={`cell-${entry.id}`} fill={getBarColor(entry.attendance)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
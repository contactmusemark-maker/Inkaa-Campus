import React from 'react';
import { CalendarDays, RefreshCw } from 'lucide-react';

export default function DashboardHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <h1 className="text-2xl font-700 text-foreground">Campus Dashboard</h1>
        <div className="flex items-center gap-2 mt-1">
          <CalendarDays size={13} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Wednesday, 13 May 2026</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">Springdale International School</span>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 border border-green-200">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-500 text-green-700">Live Data</span>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-150">
          <RefreshCw size={13} />
          <span className="hidden sm:inline text-xs">Refresh</span>
        </button>
        <select className="input-base py-1.5 text-xs max-w-[160px]" defaultValue="today">
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="term">This Term</option>
        </select>
      </div>
    </div>
  );
}
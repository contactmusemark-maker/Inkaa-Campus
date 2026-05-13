'use client';

import React from 'react';
import { Trash2, Download, MessageSquare, UserCheck, X } from 'lucide-react';
import { toast } from 'sonner';

interface StudentBulkActionBarProps {
  selectedIds: Set<string>;
  onClear: () => void;
}

export default function StudentBulkActionBar({ selectedIds, onClear }: StudentBulkActionBarProps) {
  const count = selectedIds.size;

  if (count === 0) return null;

  return (
    <div className="animate-slide-up mb-3">
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-foreground text-primary-foreground shadow-lg">
        <span className="text-sm font-600 whitespace-nowrap">
          {count} student{count > 1 ? 's' : ''} selected
        </span>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <button
            onClick={() => toast.success(`Exported ${count} student records`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-500 transition-colors"
          >
            <Download size={13} />
            Export
          </button>
          <button
            onClick={() => toast.success(`WhatsApp message sent to parents of ${count} students`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-500 transition-colors"
          >
            <MessageSquare size={13} />
            Message Parents
          </button>
          <button
            onClick={() => toast.success(`Attendance marked for ${count} students`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-500 transition-colors"
          >
            <UserCheck size={13} />
            Mark Attendance
          </button>
          <button
            onClick={() => toast.error(`Delete ${count} students? This action requires confirmation.`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/80 hover:bg-red-500 text-xs font-500 transition-colors"
          >
            <Trash2 size={13} />
            Delete
          </button>
          <button
            onClick={onClear}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            title="Clear selection"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
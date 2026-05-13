'use client';

import React from 'react';
import { GraduationCap, UserPlus, Download, Upload, MoreHorizontal } from 'lucide-react';
import { toast } from 'sonner';

interface StudentTableHeaderProps {
  totalCount: number;
  filteredCount: number;
  onAddStudent: () => void;
}

export default function StudentTableHeader({ totalCount, filteredCount, onAddStudent }: StudentTableHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center">
            <GraduationCap size={18} className="text-purple-600" />
          </div>
          <div>
            <h1 className="text-2xl font-700 text-foreground">Student Management</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              <span className="font-mono-data font-600 text-foreground">{filteredCount}</span> of{' '}
              <span className="font-mono-data font-600 text-foreground">{totalCount}</span> students
              {filteredCount !== totalCount && ' (filtered)'}
              {' · '}Springdale International School
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        <button
          onClick={() => toast.success('Student data exported as CSV')}
          className="btn-secondary flex items-center gap-1.5 py-2 px-3 text-xs"
        >
          <Download size={14} />
          Export CSV
        </button>
        <button
          onClick={() => toast.info('Import template downloaded. Upload the filled sheet to bulk-add students.')}
          className="btn-secondary flex items-center gap-1.5 py-2 px-3 text-xs"
        >
          <Upload size={14} />
          Bulk Import
        </button>
        <button
          className="btn-secondary flex items-center gap-1.5 py-2 px-2 text-xs"
          title="More actions"
        >
          <MoreHorizontal size={14} />
        </button>
        <button
          onClick={onAddStudent}
          className="btn-primary flex items-center gap-1.5 py-2 px-4 text-sm"
        >
          <UserPlus size={15} />
          New Admission
        </button>
      </div>
    </div>
  );
}
import React from 'react';
import { ClipboardList, ChevronRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';

const exams = [
  { id: 'exam-1', name: 'Unit Test 4 — Grade 10', subject: 'Mathematics', date: '16 May 2026', classes: '10-A, 10-B, 10-C', status: 'scheduled' },
  { id: 'exam-2', name: 'Mid-Term Exam', subject: 'All Subjects', date: '22 May 2026', classes: 'All Classes', status: 'upcoming' },
  { id: 'exam-3', name: 'Science Practical', subject: 'Physics & Chemistry', date: '19 May 2026', classes: '11-A, 11-B', status: 'scheduled' },
  { id: 'exam-4', name: 'Board Prep Mock Test', subject: 'All Subjects', date: '28 May 2026', classes: '12-A, 12-B', status: 'upcoming' },
];

export default function UpcomingExams() {
  return (
    <div className="card-elevated p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ClipboardList size={16} className="text-indigo-600" />
          <h3 className="text-sm font-700 text-foreground">Upcoming Exams</h3>
        </div>
        <button className="flex items-center gap-1 text-xs text-primary font-600 hover:underline">
          All <ChevronRight size={12} />
        </button>
      </div>
      <div className="space-y-3">
        {exams?.map((exam) => (
          <div key={exam?.id} className="flex items-start gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted/70 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-xs font-800 text-indigo-700 leading-none">{exam?.date?.split(' ')?.[0]}</span>
              <span className="text-[9px] text-indigo-500 leading-none mt-0.5">{exam?.date?.split(' ')?.[1]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-600 text-foreground leading-snug">{exam?.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{exam?.subject}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{exam?.classes}</p>
            </div>
            <Badge variant={exam?.status === 'scheduled' ? 'info' : 'pending'} className="text-[10px] flex-shrink-0">
              {exam?.status === 'scheduled' ? 'Scheduled' : 'Upcoming'}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
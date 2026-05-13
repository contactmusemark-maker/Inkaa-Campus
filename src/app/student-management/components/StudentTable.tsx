'use client';

import React, { useState } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Eye, Pencil, IdCard, Trash2, ChevronLeft, ChevronRight, Bus, Building2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { toast } from 'sonner';
import type { Student } from './StudentManagementScreen';

interface StudentTableProps {
  students: Student[];
  selectedIds: Set<string>;
  onSelectAll: (checked: boolean) => void;
  onSelectOne: (id: string, checked: boolean) => void;
  allSelected: boolean;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

type SortKey = 'name' | 'rollNo' | 'class' | 'attendancePct' | 'admissionDate';
type SortDir = 'asc' | 'desc';

const feeStatusVariant = (status: Student['feeStatus']) => {
  if (status === 'Paid') return 'active';
  if (status === 'Partial') return 'partial';
  if (status === 'Defaulter') return 'defaulter';
  return 'pending';
};

export default function StudentTable({
  students,
  selectedIds,
  onSelectAll,
  onSelectOne,
  allSelected,
  currentPage,
  totalPages,
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
}: StudentTableProps) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
  };

  const sorted = [...students].sort((a, b) => {
    let av: string | number = a[sortKey];
    let bv: string | number = b[sortKey];
    if (sortKey === 'class') { av = parseInt(a.class); bv = parseInt(b.class); }
    if (sortKey === 'attendancePct') { av = a.attendancePct; bv = b.attendancePct; }
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={12} className="text-muted-foreground opacity-40" />;
    return sortDir === 'asc' ? <ArrowUp size={12} className="text-primary" /> : <ArrowDown size={12} className="text-primary" />;
  };

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  const columns: { key: SortKey | null; label: string; sortable?: boolean }[] = [
    { key: null, label: '' },
    { key: 'name', label: 'Student', sortable: true },
    { key: 'rollNo', label: 'Roll No.', sortable: true },
    { key: 'class', label: 'Class', sortable: true },
    { key: null, label: 'Gender' },
    { key: null, label: 'Parent / Guardian' },
    { key: null, label: 'Phone' },
    { key: null, label: 'Fee Status' },
    { key: 'attendancePct', label: 'Attendance', sortable: true },
    { key: 'admissionDate', label: 'Admitted', sortable: true },
    { key: null, label: 'Actions' },
  ];

  if (students.length === 0) {
    return (
      <div className="card-elevated">
        <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <span className="text-3xl">🎓</span>
          </div>
          <h3 className="text-base font-700 text-foreground mb-2">No students found</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            No students match your current filters. Try adjusting the search or filter criteria, or add a new student admission.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card-elevated overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm min-w-[1100px]">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {/* Checkbox */}
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  className="w-4 h-4 rounded accent-primary cursor-pointer"
                  aria-label="Select all students"
                />
              </th>
              {columns.slice(1).map((col, i) => (
                <th
                  key={`th-${col.label || i}`}
                  className={`px-4 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wide whitespace-nowrap ${col.sortable ? 'cursor-pointer hover:text-foreground select-none' : ''}`}
                  onClick={col.sortable && col.key ? () => handleSort(col.key as SortKey) : undefined}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && col.key && <SortIcon col={col.key as SortKey} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((student) => {
              const isSelected = selectedIds.has(student.id);
              const isHovered = hoveredRow === student.id;
              const initials = student.name.split(' ').map((n) => n[0]).join('').slice(0, 2);

              return (
                <tr
                  key={student.id}
                  onMouseEnter={() => setHoveredRow(student.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className={`
                    border-b border-border/50 last:border-0 transition-colors duration-100
                    ${isSelected ? 'bg-primary/5' : isHovered ? 'bg-muted/40' : ''}
                  `}
                >
                  {/* Checkbox */}
                  <td className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => onSelectOne(student.id, e.target.checked)}
                      className="w-4 h-4 rounded accent-primary cursor-pointer"
                      aria-label={`Select ${student.name}`}
                    />
                  </td>

                  {/* Student name + avatar */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5 min-w-[160px]">
                      <div className="w-8 h-8 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-700">{initials}</span>
                      </div>
                      <div>
                        <p className="font-600 text-foreground whitespace-nowrap">{student.name}</p>
                        <p className="text-xs text-muted-foreground">{student.email}</p>
                      </div>
                    </div>
                  </td>

                  {/* Roll no */}
                  <td className="px-4 py-3">
                    <span className="font-mono-data text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md whitespace-nowrap">
                      {student.rollNo}
                    </span>
                  </td>

                  {/* Class + section */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-600 text-foreground">
                      Grade {student.class}-{student.section}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      {student.transport && (
                        <span title="Transport" className="flex items-center gap-0.5 text-[10px] text-blue-600">
                          <Bus size={10} /> Bus
                        </span>
                      )}
                      {student.hostel && (
                        <span title="Hostel" className="flex items-center gap-0.5 text-[10px] text-purple-600 ml-1">
                          <Building2 size={10} /> Hostel
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Gender */}
                  <td className="px-4 py-3">
                    <span className={`text-xs font-500 ${student.gender === 'Female' ? 'text-pink-600' : 'text-blue-600'}`}>
                      {student.gender}
                    </span>
                  </td>

                  {/* Parent name */}
                  <td className="px-4 py-3">
                    <p className="text-sm text-foreground whitespace-nowrap">{student.parentName}</p>
                    <p className="text-xs text-muted-foreground">{student.dob}</p>
                  </td>

                  {/* Phone */}
                  <td className="px-4 py-3">
                    <span className="font-mono-data text-xs text-muted-foreground whitespace-nowrap">{student.phone}</span>
                  </td>

                  {/* Fee status */}
                  <td className="px-4 py-3">
                    <Badge variant={feeStatusVariant(student.feeStatus)} dot>
                      {student.feeStatus}
                    </Badge>
                  </td>

                  {/* Attendance % */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 min-w-[80px]">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            student.attendancePct >= 90 ? 'bg-green-500' :
                            student.attendancePct >= 75 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${student.attendancePct}%` }}
                        />
                      </div>
                      <span className={`font-mono-data text-xs font-600 whitespace-nowrap ${
                        student.attendancePct >= 90 ? 'text-green-600' :
                        student.attendancePct >= 75 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {student.attendancePct}%
                      </span>
                    </div>
                  </td>

                  {/* Admission date */}
                  <td className="px-4 py-3">
                    <span className="font-mono-data text-xs text-muted-foreground whitespace-nowrap">{student.admissionDate}</span>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className={`flex items-center gap-1 transition-opacity duration-150 ${isHovered || isSelected ? 'opacity-100' : 'opacity-0'}`}>
                      <button
                        title="View student profile"
                        onClick={() => toast.info(`Opening profile: ${student.name}`)}
                        className="p-1.5 rounded-md hover:bg-blue-100 text-muted-foreground hover:text-blue-600 transition-colors"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        title="Edit student details"
                        onClick={() => toast.info(`Editing: ${student.name}`)}
                        className="p-1.5 rounded-md hover:bg-amber-100 text-muted-foreground hover:text-amber-600 transition-colors"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        title="Generate ID card"
                        onClick={() => toast.success(`ID card generated for ${student.name}`)}
                        className="p-1.5 rounded-md hover:bg-purple-100 text-muted-foreground hover:text-purple-600 transition-colors"
                      >
                        <IdCard size={14} />
                      </button>
                      <button
                        title="Delete student record — this cannot be undone"
                        onClick={() => toast.error(`Delete action requires confirmation for ${student.name}`)}
                        className="p-1.5 rounded-md hover:bg-red-100 text-muted-foreground hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 border-t border-border bg-muted/20">
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            Showing <span className="font-mono-data font-600 text-foreground">{startItem}–{endItem}</span> of{' '}
            <span className="font-mono-data font-600 text-foreground">{totalCount}</span> students
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="input-base py-1 text-xs max-w-[70px]"
            >
              {[10, 20, 50, 100].map((n) => (
                <option key={`ps-${n}`} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-border bg-card hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft size={14} />
          </button>

          {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
            let page: number;
            if (totalPages <= 7) page = i + 1;
            else if (currentPage <= 4) page = i + 1;
            else if (currentPage >= totalPages - 3) page = totalPages - 6 + i;
            else page = currentPage - 3 + i;

            return (
              <button
                key={`page-${page}`}
                onClick={() => onPageChange(page)}
                className={`w-8 h-8 rounded-lg text-xs font-500 transition-colors ${
                  currentPage === page
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-border bg-card hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
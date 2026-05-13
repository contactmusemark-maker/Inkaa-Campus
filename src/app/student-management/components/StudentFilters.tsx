'use client';

import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import type { FilterState, FeeStatusFilter, GenderFilter } from './StudentManagementScreen';

interface StudentFiltersProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
}

const classes = ['All', '6', '7', '8', '9', '10', '11', '12'];
const sections = ['All', 'A', 'B', 'C', 'D'];
const feeStatuses: FeeStatusFilter[] = ['All', 'Paid', 'Partial', 'Defaulter', 'Pending'];
const genders: GenderFilter[] = ['All', 'Male', 'Female'];
const admissionYears = ['All', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];

const feeStatusColors: Record<string, string> = {
  All: 'bg-muted text-muted-foreground border-border',
  Paid: 'bg-green-50 text-green-700 border-green-200',
  Partial: 'bg-amber-50 text-amber-700 border-amber-200',
  Defaulter: 'bg-red-50 text-red-700 border-red-200',
  Pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
};

export default function StudentFilters({ filters, onFilterChange }: StudentFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.class !== 'All' ||
    filters.section !== 'All' ||
    filters.feeStatus !== 'All' ||
    filters.gender !== 'All' ||
    filters.admissionYear !== 'All';

  const clearAll = () => {
    onFilterChange('search', '');
    onFilterChange('class', 'All');
    onFilterChange('section', 'All');
    onFilterChange('feeStatus', 'All');
    onFilterChange('gender', 'All');
    onFilterChange('admissionYear', 'All');
  };

  return (
    <div className="card-elevated p-4 space-y-3">
      {/* Search + selects row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, roll no, parent, phone..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="input-base pl-9 py-2 text-sm"
          />
          {filters.search && (
            <button
              onClick={() => onFilterChange('search', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Selects */}
        <div className="flex gap-2 flex-wrap">
          <div className="flex items-center gap-1">
            <SlidersHorizontal size={13} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-500">Filters:</span>
          </div>
          <select
            value={filters.class}
            onChange={(e) => onFilterChange('class', e.target.value)}
            className="input-base py-1.5 text-xs max-w-[90px]"
          >
            {classes.map((c) => (
              <option key={`cls-opt-${c}`} value={c}>
                {c === 'All' ? 'All Classes' : `Grade ${c}`}
              </option>
            ))}
          </select>
          <select
            value={filters.section}
            onChange={(e) => onFilterChange('section', e.target.value)}
            className="input-base py-1.5 text-xs max-w-[110px]"
          >
            {sections.map((s) => (
              <option key={`sec-opt-${s}`} value={s}>
                {s === 'All' ? 'All Sections' : `Section ${s}`}
              </option>
            ))}
          </select>
          <select
            value={filters.gender}
            onChange={(e) => onFilterChange('gender', e.target.value)}
            className="input-base py-1.5 text-xs max-w-[110px]"
          >
            {genders.map((g) => (
              <option key={`gen-opt-${g}`} value={g}>
                {g === 'All' ? 'All Genders' : g}
              </option>
            ))}
          </select>
          <select
            value={filters.admissionYear}
            onChange={(e) => onFilterChange('admissionYear', e.target.value)}
            className="input-base py-1.5 text-xs max-w-[130px]"
          >
            {admissionYears.map((y) => (
              <option key={`yr-opt-${y}`} value={y}>
                {y === 'All' ? 'All Years' : `Admitted ${y}`}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-primary font-500 hover:underline whitespace-nowrap"
          >
            <X size={12} />
            Clear all
          </button>
        )}
      </div>

      {/* Fee status chips */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted-foreground font-500">Fee Status:</span>
        {feeStatuses.map((status) => (
          <button
            key={`fee-chip-${status}`}
            onClick={() => onFilterChange('feeStatus', status)}
            className={`
              px-3 py-1 rounded-full text-xs font-500 border transition-all duration-150
              ${filters.feeStatus === status
                ? feeStatusColors[status] + 'ring-2 ring-offset-1 ring-current' :'bg-muted text-muted-foreground border-border hover:bg-secondary'}
            `}
          >
            {status === 'All' ? 'All' : status}
          </button>
        ))}
      </div>
    </div>
  );
}
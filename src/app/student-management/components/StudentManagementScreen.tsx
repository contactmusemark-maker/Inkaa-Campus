'use client';

import React, { useState, useMemo } from 'react';
import StudentTableHeader from './StudentTableHeader';
import StudentFilters from './StudentFilters';
import StudentTable from './StudentTable';
import StudentAdmissionModal from './StudentAdmissionModal';
import StudentBulkActionBar from './StudentBulkActionBar';
import { BookOpen, Bus, FileCheck2, HeartPulse, Link2, School, Trophy, UserPlus } from 'lucide-react';

export interface Student {
  id: string;
  photo: string;
  name: string;
  rollNo: string;
  class: string;
  section: string;
  gender: 'Male' | 'Female';
  dob: string;
  parentName: string;
  phone: string;
  feeStatus: 'Paid' | 'Partial' | 'Defaulter' | 'Pending';
  attendancePct: number;
  admissionDate: string;
  email: string;
  address: string;
  bloodGroup: string;
  transport: boolean;
  hostel: boolean;
}

export const mockStudents: Student[] = [
  { id: 'stu-001', photo: '', name: 'Aarav Sharma', rollNo: 'SPR-10A-001', class: '10', section: 'A', gender: 'Male', dob: '12/04/2010', parentName: 'Rajesh Sharma', phone: '+91 98765 43210', feeStatus: 'Paid', attendancePct: 94, admissionDate: '01/06/2021', email: 'aarav.sharma@student.inkaa.in', address: '24 MG Road, Bangalore', bloodGroup: 'B+', transport: true, hostel: false },
  { id: 'stu-002', photo: '', name: 'Priya Nair', rollNo: 'SPR-10A-002', class: '10', section: 'A', gender: 'Female', dob: '28/07/2010', parentName: 'Suresh Nair', phone: '+91 87654 32109', feeStatus: 'Partial', attendancePct: 87, admissionDate: '01/06/2021', email: 'priya.nair@student.inkaa.in', address: '12 Residency Road, Bangalore', bloodGroup: 'A+', transport: false, hostel: false },
  { id: 'stu-003', photo: '', name: 'Rohan Kapoor', rollNo: 'SPR-10A-032', class: '10', section: 'A', gender: 'Male', dob: '15/01/2010', parentName: 'Vikram Kapoor', phone: '+91 76543 21098', feeStatus: 'Defaulter', attendancePct: 71, admissionDate: '15/07/2020', email: 'rohan.kapoor@student.inkaa.in', address: '78 Koramangala, Bangalore', bloodGroup: 'O-', transport: true, hostel: false },
  { id: 'stu-004', photo: '', name: 'Sneha Patel', rollNo: 'SPR-08B-019', class: '8', section: 'B', gender: 'Female', dob: '03/09/2012', parentName: 'Dinesh Patel', phone: '+91 65432 10987', feeStatus: 'Defaulter', attendancePct: 83, admissionDate: '01/06/2022', email: 'sneha.patel@student.inkaa.in', address: '56 Jayanagar, Bangalore', bloodGroup: 'AB+', transport: false, hostel: true },
  { id: 'stu-005', photo: '', name: 'Aryan Singh', rollNo: 'SPR-11C-007', class: '11', section: 'C', gender: 'Male', dob: '22/11/2009', parentName: 'Manpreet Singh', phone: '+91 54321 09876', feeStatus: 'Paid', attendancePct: 91, admissionDate: '01/06/2020', email: 'aryan.singh@student.inkaa.in', address: '33 Indiranagar, Bangalore', bloodGroup: 'A-', transport: true, hostel: false },
  { id: 'stu-006', photo: '', name: 'Kavya Reddy', rollNo: 'SPR-07A-044', class: '7', section: 'A', gender: 'Female', dob: '08/06/2013', parentName: 'Srinivas Reddy', phone: '+91 43210 98765', feeStatus: 'Pending', attendancePct: 88, admissionDate: '01/06/2023', email: 'kavya.reddy@student.inkaa.in', address: '9 Whitefield, Bangalore', bloodGroup: 'B-', transport: false, hostel: false },
  { id: 'stu-007', photo: '', name: 'Vikram Joshi', rollNo: 'SPR-12B-011', class: '12', section: 'B', gender: 'Male', dob: '30/03/2008', parentName: 'Ajay Joshi', phone: '+91 32109 87654', feeStatus: 'Defaulter', attendancePct: 68, admissionDate: '01/06/2019', email: 'vikram.joshi@student.inkaa.in', address: '17 Electronic City, Bangalore', bloodGroup: 'O+', transport: true, hostel: true },
  { id: 'stu-008', photo: '', name: 'Meera Nair', rollNo: 'SPR-09D-028', class: '9', section: 'D', gender: 'Female', dob: '14/12/2011', parentName: 'Anoop Nair', phone: '+91 21098 76543', feeStatus: 'Partial', attendancePct: 79, admissionDate: '01/06/2022', email: 'meera.nair@student.inkaa.in', address: '45 HSR Layout, Bangalore', bloodGroup: 'A+', transport: false, hostel: false },
  { id: 'stu-009', photo: '', name: 'Aditya Kumar', rollNo: 'SPR-06C-015', class: '6', section: 'C', gender: 'Male', dob: '19/08/2014', parentName: 'Sunil Kumar', phone: '+91 10987 65432', feeStatus: 'Paid', attendancePct: 96, admissionDate: '01/06/2023', email: 'aditya.kumar@student.inkaa.in', address: '62 Bellandur, Bangalore', bloodGroup: 'AB-', transport: false, hostel: false },
  { id: 'stu-010', photo: '', name: 'Ishaan Malhotra', rollNo: 'SPR-07B-003', class: '7', section: 'B', gender: 'Male', dob: '05/02/2013', parentName: 'Deepak Malhotra', phone: '+91 99887 76655', feeStatus: 'Paid', attendancePct: 92, admissionDate: '13/05/2026', email: 'ishaan.malhotra@student.inkaa.in', address: '11 Bannerghatta Road, Bangalore', bloodGroup: 'B+', transport: true, hostel: false },
  { id: 'stu-011', photo: '', name: 'Ananya Iyer', rollNo: 'SPR-09A-022', class: '9', section: 'A', gender: 'Female', dob: '17/10/2011', parentName: 'Ramesh Iyer', phone: '+91 88776 65544', feeStatus: 'Paid', attendancePct: 98, admissionDate: '01/06/2022', email: 'ananya.iyer@student.inkaa.in', address: '29 Sadashivanagar, Bangalore', bloodGroup: 'O+', transport: false, hostel: false },
  { id: 'stu-012', photo: '', name: 'Siddharth Rao', rollNo: 'SPR-11A-016', class: '11', section: 'A', gender: 'Male', dob: '25/05/2009', parentName: 'Prasad Rao', phone: '+91 77665 54433', feeStatus: 'Partial', attendancePct: 76, admissionDate: '01/06/2020', email: 'siddharth.rao@student.inkaa.in', address: '4 Hebbal, Bangalore', bloodGroup: 'A+', transport: true, hostel: true },
];

export type FeeStatusFilter = 'All' | 'Paid' | 'Partial' | 'Defaulter' | 'Pending';
export type GenderFilter = 'All' | 'Male' | 'Female';

export interface FilterState {
  search: string;
  class: string;
  section: string;
  feeStatus: FeeStatusFilter;
  gender: GenderFilter;
  admissionYear: string;
}

export default function StudentManagementScreen() {
  const [admissionModalOpen, setAdmissionModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    class: 'All',
    section: 'All',
    feeStatus: 'All',
    gender: 'All',
    admissionYear: 'All',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filtered = useMemo(() => {
    return mockStudents.filter((s) => {
      const q = filters.search.toLowerCase();
      if (q && !s.name.toLowerCase().includes(q) && !s.rollNo.toLowerCase().includes(q) && !s.parentName.toLowerCase().includes(q) && !s.phone.includes(q)) return false;
      if (filters.class !== 'All' && s.class !== filters.class) return false;
      if (filters.section !== 'All' && s.section !== filters.section) return false;
      if (filters.feeStatus !== 'All' && s.feeStatus !== filters.feeStatus) return false;
      if (filters.gender !== 'All' && s.gender !== filters.gender) return false;
      if (filters.admissionYear !== 'All' && !s.admissionDate.endsWith(filters.admissionYear)) return false;
      return true;
    });
  }, [filters]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSelectAll = (checked: boolean) => {
    if (checked) setSelectedIds(new Set(paginated.map((s) => s.id)));
    else setSelectedIds(new Set());
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setCurrentPage(1);
    setSelectedIds(new Set());
  };

  return (
    <div className="space-y-5">
      <StudentTableHeader
        totalCount={mockStudents.length}
        filteredCount={filtered.length}
        onAddStudent={() => setAdmissionModalOpen(true)}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Admission pipeline', value: '24 pending', icon: UserPlus },
          { label: 'Parent linking', value: '18 open links', icon: Link2 },
          { label: 'Roll generation', value: 'Grade 6 ready', icon: School },
          { label: 'Promotion system', value: '91% eligible', icon: Trophy },
          { label: 'Documents', value: '74 pending', icon: FileCheck2 },
          { label: 'Medical records', value: '12 flagged', icon: HeartPulse },
          { label: 'Transport details', value: '1,046 assigned', icon: Bus },
          { label: 'Academic history', value: 'Current term', icon: BookOpen },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon size={19} />
              </span>
              <span>
                <span className="block text-sm font-800 text-foreground">{item.label}</span>
                <span className="block text-xs text-muted-foreground">{item.value}</span>
              </span>
            </button>
          );
        })}
      </div>

      <StudentFilters filters={filters} onFilterChange={handleFilterChange} />

      <div className="relative">
        <StudentBulkActionBar
          selectedIds={selectedIds}
          onClear={() => setSelectedIds(new Set())}
        />
        <StudentTable
          students={paginated}
          selectedIds={selectedIds}
          onSelectAll={handleSelectAll}
          onSelectOne={handleSelectOne}
          allSelected={paginated.length > 0 && paginated.every((s) => selectedIds.has(s.id))}
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalCount={filtered.length}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
        />
      </div>

      <StudentAdmissionModal
        open={admissionModalOpen}
        onClose={() => setAdmissionModalOpen(false)}
      />
    </div>
  );
}

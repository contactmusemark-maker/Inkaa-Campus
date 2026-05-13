'use client';

import React, { useState } from 'react';
import { AlertTriangle, MessageSquare, Phone, ChevronRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';

// BACKEND INTEGRATION POINT: GET /api/fees/defaulters?limit=8
const defaulters = [
  { id: 'def-001', name: 'Rohan Kapoor', class: '10-A', rollNo: 'SPR-10A-032', overdueDays: 47, amount: '₹24,500', lastPayment: '28 Mar 2026', phone: '+91 98765 43210', risk: 'high' },
  { id: 'def-002', name: 'Sneha Patel', class: '8-B', rollNo: 'SPR-08B-019', overdueDays: 32, amount: '₹18,200', lastPayment: '12 Apr 2026', phone: '+91 87654 32109', risk: 'high' },
  { id: 'def-003', name: 'Aryan Singh', class: '11-C', rollNo: 'SPR-11C-007', overdueDays: 28, amount: '₹31,000', lastPayment: '15 Apr 2026', phone: '+91 76543 21098', risk: 'medium' },
  { id: 'def-004', name: 'Kavya Reddy', class: '7-A', rollNo: 'SPR-07A-044', overdueDays: 21, amount: '₹9,800', lastPayment: '22 Apr 2026', phone: '+91 65432 10987', risk: 'medium' },
  { id: 'def-005', name: 'Vikram Joshi', class: '12-B', rollNo: 'SPR-12B-011', overdueDays: 19, amount: '₹42,000', lastPayment: '24 Apr 2026', phone: '+91 54321 09876', risk: 'high' },
  { id: 'def-006', name: 'Meera Nair', class: '9-D', rollNo: 'SPR-09D-028', overdueDays: 14, amount: '₹15,600', lastPayment: '29 Apr 2026', phone: '+91 43210 98765', risk: 'medium' },
  { id: 'def-007', name: 'Aditya Kumar', class: '6-C', rollNo: 'SPR-06C-015', overdueDays: 11, amount: '₹8,400', lastPayment: '02 May 2026', phone: '+91 32109 87654', risk: 'low' },
  { id: 'def-008', name: 'Priya Sharma', class: '10-B', rollNo: 'SPR-10B-039', overdueDays: 8, amount: '₹12,100', lastPayment: '05 May 2026', phone: '+91 21098 76543', risk: 'low' },
];

export default function DefaultersTable() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <div className="card-elevated overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2.5">
          <AlertTriangle size={18} className="text-red-500" />
          <div>
            <h3 className="text-base font-700 text-foreground">Fee Defaulters</h3>
            <p className="text-xs text-muted-foreground">127 total · ₹6.5L outstanding</p>
          </div>
        </div>
        <button className="flex items-center gap-1 text-xs text-primary font-600 hover:underline">
          View All <ChevronRight size={12} />
        </button>
      </div>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {['Student', 'Class', 'Roll No.', 'Overdue Since', 'Amount Due', 'Risk', 'Actions']?.map((h) => (
                <th key={`dth-${h}`} className="px-4 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wide whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {defaulters?.map((d) => (
              <tr
                key={d?.id}
                onMouseEnter={() => setHoveredRow(d?.id)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`border-b border-border/50 last:border-0 transition-colors duration-100 ${hoveredRow === d?.id ? 'bg-muted/40' : ''}`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-600 text-muted-foreground">{d?.name?.charAt(0)}</span>
                    </div>
                    <span className="font-500 text-foreground whitespace-nowrap">{d?.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{d?.class}</td>
                <td className="px-4 py-3 font-mono-data text-xs text-muted-foreground whitespace-nowrap">{d?.rollNo}</td>
                <td className="px-4 py-3">
                  <span className={`font-mono-data text-xs font-600 ${d?.overdueDays > 30 ? 'text-red-600' : d?.overdueDays > 14 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                    {d?.overdueDays}d ago
                  </span>
                </td>
                <td className="px-4 py-3 font-mono-data font-600 text-foreground whitespace-nowrap">{d?.amount}</td>
                <td className="px-4 py-3">
                  <Badge variant={d?.risk === 'high' ? 'defaulter' : d?.risk === 'medium' ? 'partial' : 'pending'} dot>
                    {d?.risk === 'high' ? 'High Risk' : d?.risk === 'medium' ? 'Medium' : 'Low Risk'}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className={`flex items-center gap-1 transition-opacity duration-150 ${hoveredRow === d?.id ? 'opacity-100' : 'opacity-0'}`}>
                    <button
                      title="Send WhatsApp reminder"
                      className="p-1.5 rounded-md hover:bg-green-100 text-muted-foreground hover:text-green-600 transition-colors"
                    >
                      <MessageSquare size={14} />
                    </button>
                    <button
                      title="Call parent"
                      className="p-1.5 rounded-md hover:bg-blue-100 text-muted-foreground hover:text-blue-600 transition-colors"
                    >
                      <Phone size={14} />
                    </button>
                    <button
                      title="Collect fee now"
                      className="px-2 py-1 rounded-md bg-primary text-primary-foreground text-xs font-600 hover:bg-primary/90 transition-colors whitespace-nowrap"
                    >
                      Collect
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
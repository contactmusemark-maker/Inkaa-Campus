'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  Plus,
  ChevronDown,
  BrainCircuit,
  AlertTriangle,
  UserPlus,
  FileText,
  DollarSign,
  Calendar,
  Command,
  Sparkles,
  X,
} from 'lucide-react';


interface TopbarProps {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onMobileMenuOpen: () => void;
}

export default function Topbar({ sidebarCollapsed, onToggleSidebar, onMobileMenuOpen }: TopbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const notifications = [
    { id: 'notif-1', type: 'alert', text: '23 students absent in Grade 10-A today', time: '8 min ago', icon: AlertTriangle, color: 'text-red-500' },
    { id: 'notif-2', type: 'fee', text: '₹12,400 fee payment received from Arjun Sharma', time: '22 min ago', icon: DollarSign, color: 'text-green-500' },
    { id: 'notif-3', type: 'ai', text: 'AI detected attendance anomaly in Grade 9-B', time: '1 hr ago', icon: BrainCircuit, color: 'text-blue-500' },
    { id: 'notif-4', text: 'New admission inquiry: Priya Nair, Grade 6', time: '2 hr ago', icon: UserPlus, color: 'text-purple-500' },
    { id: 'notif-5', text: 'Monthly fee report ready for download', time: '3 hr ago', icon: FileText, color: 'text-orange-500' },
  ];

  const quickActions = [
    { id: 'qa-student', label: 'Add Student', icon: UserPlus, href: '/student-management' },
    { id: 'qa-attendance', label: 'Mark Attendance', icon: Calendar, href: '/attendance' },
    { id: 'qa-fee', label: 'Collect Fee', icon: DollarSign, href: '/fees-finance' },
    { id: 'qa-report', label: 'Generate Report', icon: FileText, href: '/ai-dashboard' },
  ];

  const commandItems = [
    { label: 'Open AI Command Center', href: '/ai-dashboard', icon: BrainCircuit },
    { label: 'Admit new student', href: '/student-management', icon: UserPlus },
    { label: 'Create announcement', href: '/communications', icon: FileText },
    { label: 'Review fee defaulters', href: '/fees-finance', icon: DollarSign },
  ];

  return (
    <header className="sticky top-0 h-20 border-b border-border/70 bg-white/76 backdrop-blur-2xl flex items-center gap-3 px-4 lg:px-6 flex-shrink-0 z-20 relative">
      {/* Mobile menu */}
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} className="text-muted-foreground" />
      </button>

      {/* Desktop sidebar toggle */}
      <button
        onClick={onToggleSidebar}
        className="hidden lg:flex p-2 rounded-xl hover:bg-muted transition-colors"
        aria-label="Toggle sidebar"
      >
        {sidebarCollapsed ? (
          <PanelLeftOpen size={18} className="text-muted-foreground" />
        ) : (
          <PanelLeftClose size={18} className="text-muted-foreground" />
        )}
      </button>

      {/* Search */}
      <div className="flex-1 max-w-xl">
        {searchOpen ? (
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              autoFocus
              type="text"
              placeholder="Search students, staff, fees..."
              className="input-base pl-9 py-2.5 text-sm shadow-sm"
              onBlur={() => setSearchOpen(false)}
            />
          </div>
        ) : (
          <button
            onClick={() => setCommandOpen(true)}
            className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-white border border-border hover:bg-slate-50 transition-all text-sm text-muted-foreground w-full max-w-md shadow-sm"
          >
            <Search size={15} />
            <span>Search modules, people, invoices...</span>
            <span className="ml-auto text-xs bg-slate-100 border border-border px-2 py-1 rounded-lg font-mono-data hidden sm:block">⌘K</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 ml-auto">
        {/* Quick actions */}
        <div className="relative">
          <button
            onClick={() => { setQuickActionsOpen((o) => !o); setNotifOpen(false); }}
            className="btn-primary flex items-center gap-1.5 py-2.5 px-3 text-xs"
          >
            <Plus size={14} />
            <span className="hidden sm:inline">Quick Add</span>
            <ChevronDown size={12} />
          </button>
          {quickActionsOpen && (
            <div className="absolute right-0 top-full mt-3 w-56 glass-panel rounded-2xl py-2 animate-fade-scale z-50">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.id}
                    href={action.href}
                    onClick={() => setQuickActionsOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-600 text-foreground hover:bg-muted transition-colors"
                  >
                    <Icon size={15} className="text-muted-foreground" />
                    {action.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen((o) => !o); setQuickActionsOpen(false); }}
            className="relative p-2.5 rounded-xl hover:bg-muted transition-colors"
            aria-label="Notifications"
          >
            <Bell size={18} className="text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-3 w-80 glass-panel rounded-2xl animate-fade-scale z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/70">
                <span className="font-800 text-sm text-foreground">Notifications</span>
                <span className="status-badge badge-defaulter text-[11px]">5 new</span>
              </div>
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div key={n.id} className="flex gap-3 px-4 py-3 hover:bg-white/80 transition-colors border-b border-border/50 last:border-0 cursor-pointer">
                      <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon size={15} className={n.color} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm text-foreground leading-snug">{n.text}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="px-4 py-2.5 border-t border-border">
                <button className="text-xs text-primary font-500 hover:underline w-full text-center">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="flex items-center gap-2 pl-1">
          <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center cursor-pointer shadow-md">
            <span className="text-white text-xs font-700">SM</span>
          </div>
        </div>
      </div>

      {commandOpen && (
        <div className="fixed inset-0 z-[80] bg-slate-950/30 p-4 backdrop-blur-sm" onClick={() => setCommandOpen(false)}>
          <div className="mx-auto mt-20 w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-white shadow-lg" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Command size={18} className="text-primary" />
              <input autoFocus className="flex-1 bg-transparent text-sm outline-none" placeholder="Jump to anything..." />
              <button onClick={() => setCommandOpen(false)} className="rounded-xl p-1.5 text-muted-foreground hover:bg-muted">
                <X size={16} />
              </button>
            </div>
            <div className="p-2">
              <div className="mb-2 flex items-center gap-2 px-3 py-2 text-xs font-800 uppercase tracking-wider text-slate-400">
                <Sparkles size={13} />
                Smart actions
              </div>
              {commandItems.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setCommandOpen(false)}
                    className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-700 text-foreground transition hover:bg-slate-50"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <ItemIcon size={17} />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

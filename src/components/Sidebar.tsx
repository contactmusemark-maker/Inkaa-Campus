'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { LayoutDashboard, Users, UserCheck, CalendarDays, CreditCard, BookOpen, ClipboardList, BarChart3, Bell, Settings, ChevronDown, GraduationCap, Bus, Building2, Library, BrainCircuit, LogOut, Megaphone, ShieldCheck, Plug, BriefcaseBusiness, X,  } from 'lucide-react';


interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href?: string;
  badge?: number;
  children?: { id: string; label: string; href: string; badge?: number }[];
}

const navGroups: { groupLabel: string; items: NavItem[] }[] = [
  {
    groupLabel: 'OVERVIEW',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/school-admin-dashboard' },
    ],
  },
  {
    groupLabel: 'ACADEMICS',
    items: [
      { id: 'students', label: 'Students', icon: GraduationCap, href: '/student-management', badge: 3 },
      { id: 'staff', label: 'Staff & Teachers', icon: UserCheck, href: '/staff-management' },
      { id: 'attendance', label: 'Attendance', icon: CalendarDays, href: '/attendance' },
      { id: 'exams', label: 'Exams & Results', icon: ClipboardList, href: '/exams-results' },
      { id: 'lms', label: 'Learning System', icon: BookOpen, href: '/student-management' },
      { id: 'student-portal', label: 'Student Portal', icon: BookOpen, href: '/student-portal' },
      { id: 'parent-portal', label: 'Parent Portal', icon: Users, href: '/parent-portal' },
    ],
  },
  {
    groupLabel: 'FINANCE',
    items: [
      { id: 'fees', label: 'Fees & Finance', icon: CreditCard, href: '/fees-finance', badge: 12 },
      { id: 'payroll', label: 'HR & Payroll', icon: Users, href: '/staff-management' },
    ],
  },
  {
    groupLabel: 'CAMPUS',
    items: [
      { id: 'transport', label: 'Transport', icon: Bus, href: '/transport-management' },
      { id: 'hostel', label: 'Hostel', icon: Building2, href: '/hostel-management' },
      { id: 'library', label: 'Library', icon: Library, href: '/library-management' },
    ],
  },
  {
    groupLabel: 'INSIGHTS',
    items: [
      { id: 'analytics', label: 'Analytics', icon: BarChart3, href: '/school-admin-dashboard' },
      { id: 'ai', label: 'AI Command Center', icon: BrainCircuit, href: '/ai-dashboard', badge: 2 },
      { id: 'ai-admissions', label: 'AI Admissions', icon: GraduationCap, href: '/ai-admissions' },
      { id: 'notifications', label: 'Notifications', icon: Bell, href: '/school-admin-dashboard', badge: 5 },
      { id: 'announcements', label: 'Communications', icon: Megaphone, href: '/communications' },
    ],
  },
  {
    groupLabel: 'ENTERPRISE',
    items: [
      { id: 'advanced-ops', label: 'Advanced Ops', icon: Building2, href: '/advanced-operations' },
      { id: 'compliance', label: 'Compliance', icon: ShieldCheck, href: '/compliance-reporting' },
      { id: 'integrations', label: 'Integrations', icon: Plug, href: '/integrations' },
      { id: 'super-admin', label: 'Super Admin', icon: BriefcaseBusiness, href: '/super-admin' },
    ],
  },
  {
    groupLabel: 'SYSTEM',
    items: [
      { id: 'settings', label: 'Campus Settings', icon: Settings, href: '/school-admin-dashboard' },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onMobileClose: () => void;
  currentPath: string;
}

export default function Sidebar({ collapsed, mobileOpen, onMobileClose, currentPath }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isActive = (href?: string) => href === currentPath;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:flex flex-col h-screen bg-white/88 border-r border-border/80 backdrop-blur-xl
          sidebar-transition overflow-hidden flex-shrink-0
          ${collapsed ? 'w-20' : 'w-72'}
        `}
        style={{ zIndex: 30 }}
      >
        <SidebarContent
          collapsed={collapsed}
          expandedItems={expandedItems}
          onToggleExpand={toggleExpand}
          isActive={isActive}
        />
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col w-80 bg-white/95 border-r border-border backdrop-blur-xl
          lg:hidden transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <AppLogo size={32} />
            <span className="font-800 text-base text-foreground">Inkaa Campus</span>
          </div>
          <button
            onClick={onMobileClose}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
            aria-label="Close sidebar"
          >
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>
        <SidebarContent
          collapsed={false}
          expandedItems={expandedItems}
          onToggleExpand={toggleExpand}
          isActive={isActive}
        />
      </aside>
    </>
  );
}

function SidebarContent({
  collapsed,
  expandedItems,
  onToggleExpand,
  isActive,
}: {
  collapsed: boolean;
  expandedItems: Set<string>;
  onToggleExpand: (id: string) => void;
  isActive: (href?: string) => boolean;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center h-20 border-b border-border/70 flex-shrink-0 ${collapsed ? 'justify-center px-0' : 'px-5 gap-3'}`}>
        <AppLogo size={32} />
        {!collapsed && (
          <div className="min-w-0">
            <span className="font-800 text-sm text-foreground block leading-tight">Inkaa Campus</span>
            <span className="text-xs text-muted-foreground">Enterprise Campus OS</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3">
        {navGroups.map((group) => (
          <div key={`group-${group.groupLabel}`} className="mb-4">
            {!collapsed && (
              <p className="px-3 mb-2 text-[10px] font-800 tracking-widest text-slate-400 uppercase">
                {group.groupLabel}
              </p>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const expanded = expandedItems.has(item.id);

              if (item.children) {
                return (
                  <div key={`nav-${item.id}`}>
                    <button
                      onClick={() => onToggleExpand(item.id)}
                      className={`
                        w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl mb-1
                        text-sm font-700 transition-all duration-200
                        ${active ? 'nav-item-active shadow-sm' : 'text-muted-foreground hover:bg-slate-100 hover:text-foreground'}
                        ${collapsed ? 'justify-center' : ''}
                      `}
                    >
                      <Icon size={18} className="flex-shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          {item.badge && (
                            <span className="bg-primary text-primary-foreground text-[10px] font-600 px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                              {item.badge}
                            </span>
                          )}
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                          />
                        </>
                      )}
                    </button>
                    {expanded && !collapsed && (
                      <div className="ml-7 border-l border-border pl-3 mb-1">
                        {item.children.map((child) => (
                          <Link
                            key={`child-${child.id}`}
                            href={child.href}
                            className={`
                              flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors
                              ${isActive(child.href) ? 'text-primary font-500' : 'text-muted-foreground hover:text-foreground'}
                            `}
                          >
                            {child.label}
                            {child.badge && (
                              <span className="ml-auto bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded-full">
                                {child.badge}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={`nav-${item.id}`}
                  href={item.href || '#'}
                  title={collapsed ? item.label : undefined}
                  className={`
                    flex items-center gap-2.5 px-3 py-2.5 rounded-xl mb-1
                    text-sm font-700 transition-all duration-200 group relative
                    ${active ? 'nav-item-active shadow-sm' : 'text-muted-foreground hover:bg-slate-100 hover:text-foreground'}
                    ${collapsed ? 'justify-center' : ''}
                  `}
                >
                  <Icon size={18} className="flex-shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="bg-primary text-primary-foreground text-[10px] font-800 px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom user section */}
      <div className={`border-t border-border/70 p-3 flex-shrink-0 ${collapsed ? 'flex justify-center' : ''}`}>
        {collapsed ? (
          <button className="p-2 rounded-lg hover:bg-muted transition-colors" title="Logout">
            <LogOut size={18} className="text-muted-foreground" />
          </button>
        ) : (
          <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-white p-2 shadow-sm">
            <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-700">SA</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-600 text-foreground truncate">Suresh Mehta</p>
              <p className="text-xs text-muted-foreground truncate">School Admin</p>
            </div>
            <button className="p-1.5 rounded-lg hover:bg-muted transition-colors flex-shrink-0" title="Logout">
              <LogOut size={15} className="text-muted-foreground" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

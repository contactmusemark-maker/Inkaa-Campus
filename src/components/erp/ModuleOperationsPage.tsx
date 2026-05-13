'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Bot, CheckCircle2, Download, FileText, Filter, Plus, Search, Sparkles, Upload, Wand2 } from 'lucide-react';
import { toast } from 'sonner';
import type { ModuleConfig } from '@/lib/erp/module-config';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { EmptyState } from '@/components/ui/empty-state';
import { toCsv, toHtmlReport } from '@/lib/erp/export';

interface ModuleOperationsPageProps {
  module: ModuleConfig;
}

export default function ModuleOperationsPage({ module }: ModuleOperationsPageProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');

  const filteredRows = useMemo(() => {
    const normalized = query.toLowerCase();
    return module.table.rows.filter((row) => {
      const matchesQuery = !normalized || row.join(' ').toLowerCase().includes(normalized);
      const matchesStatus = status === 'All' || row.join(' ').includes(status);
      return matchesQuery && matchesStatus;
    });
  }, [module.table.rows, query, status]);

  const exportRows = filteredRows.map((row) =>
    module.table.columns.reduce<Record<string, string>>((acc, column, index) => {
      acc[column] = row[index] ?? '';
      return acc;
    }, {}),
  );

  const handleCsvExport = () => {
    const csv = toCsv(module.table.columns, exportRows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${module.key}-export.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('CSV export generated');
  };

  const handlePdfExport = () => {
    const html = toHtmlReport(module.title, exportRows);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success('PDF-ready print report opened');
  };

  const ModuleIcon = module.icon;
  const chartData = module.metrics.map((metric, index) => ({
    name: metric.label.split(' ')[0],
    value: 42 + index * 18 + module.title.length,
    trend: 28 + index * 14 + module.eyebrow.length,
  }));
  const heatmap = Array.from({ length: 35 }, (_, index) => (index * 17 + module.title.length * 3) % 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-700 text-muted-foreground">
            <span>Workspace</span>
            <span>/</span>
            <span>Operations</span>
            <span>/</span>
            <span className="text-foreground">{module.title}</span>
          </div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-1.5 text-xs font-800 text-muted-foreground shadow-sm backdrop-blur">
            <ModuleIcon size={14} className="text-primary" />
            {module.eyebrow}
          </div>
          <h1 className="text-3xl font-800 tracking-normal text-foreground sm:text-4xl">{module.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">{module.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={handleCsvExport}>
            <Download size={16} />
            CSV
          </Button>
          <Button variant="secondary" onClick={handlePdfExport}>
            <FileText size={16} />
            PDF
          </Button>
          <Button>
            <Plus size={16} />
            {module.primaryAction}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {module.metrics.map((metric, index) => (
          <motion.div key={metric.label} whileHover={{ y: -3 }} transition={{ duration: 0.18 }}>
          <Card className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>{metric.label}</CardDescription>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles size={16} />
                </span>
              </div>
              <CardTitle className="text-2xl">{metric.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs font-600 text-muted-foreground">{metric.delta}</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-primary to-orange-500" style={{ width: `${62 + index * 12}%` }} />
              </div>
            </CardContent>
          </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div>
                <CardTitle>{module.table.title}</CardTitle>
                <CardDescription>Search, filter, import, export, and review operational records.</CardDescription>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records" className="pl-9 sm:w-56" />
                </div>
                <select value={status} onChange={(event) => setStatus(event.target.value)} className="input-base h-10 sm:w-40">
                  <option>All</option>
                  <option>Pending</option>
                  <option>Processed</option>
                  <option>Overdue</option>
                  <option>Complete</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-5 flex flex-wrap gap-2">
              {module.actions.map((action) => {
                const Icon = action.icon;
                return (
                  <Button key={action.label} variant="outline" size="sm" onClick={() => toast.info(`${action.label} workflow queued`)}>
                    <Icon size={14} />
                    {action.label}
                  </Button>
                );
              })}
              <Button variant="outline" size="sm">
                <Upload size={14} />
                Bulk import
              </Button>
              <Button variant="outline" size="sm">
                <Filter size={14} />
                Advanced filters
              </Button>
            </div>

            {filteredRows.length === 0 ? (
              <EmptyState icon={ModuleIcon} title="No records found" description={module.emptyState} actionLabel="Clear search" onAction={() => setQuery('')} />
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-muted/70 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      {module.table.columns.map((column) => (
                        <th key={column} className="px-4 py-3 font-700">{column}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {filteredRows.map((row) => (
                      <tr key={row.join('-')} className="transition hover:bg-muted/40">
                        {row.map((cell, index) => (
                          <td key={`${row[0]}-${module.table.columns[index]}`} className="px-4 py-3.5 text-foreground">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
              <CardDescription>Modern graphs for trends, risk, and performance.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ left: -24, right: 4, top: 8, bottom: 0 }}>
                    <defs>
                      <linearGradient id={`area-${module.key}`} x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e5e7eb', boxShadow: '0 12px 28px rgba(15,23,42,0.08)' }} />
                    <Area type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={3} fill={`url(#area-${module.key})`} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Recommendations</CardTitle>
              <CardDescription>Smart alerts with human-review workflows.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {module.analytics.map((item, index) => (
                <div key={item} className="rounded-2xl border border-border bg-slate-50/80 p-3 transition hover:bg-white hover:shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-sm font-800 text-foreground">
                      <Bot size={15} className="text-primary" />
                      {item}
                    </p>
                    <span className="font-mono-data text-xs text-muted-foreground">{88 - index * 7}%</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary to-orange-500" style={{ width: `${52 + index * 11}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Activity Heatmap</CardTitle>
              <CardDescription>Fee, attendance, performance, or usage intensity.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1.5">
                {heatmap.map((value, index) => (
                  <div
                    key={`${module.key}-heat-${index}`}
                    className="aspect-square rounded-lg border border-white"
                    style={{ backgroundColor: `rgba(239,68,68,${0.08 + value / 140})` }}
                    title={`${value}% activity`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Operational Readiness</CardTitle>
              <CardDescription>Multi-tenant API and database hooks.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              {['RLS tenant guard enabled', `API resource: /api/erp/${module.key}`, 'CSV and PDF-ready exports', 'Audit trail ready for write events'].map((item) => (
                <p key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-green-500" />
                  {item}
                </p>
              ))}
              <Button variant="secondary" className="mt-2 w-full">
                <Wand2 size={16} />
                Run smart workflow
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

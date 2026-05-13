'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Bell,
  Bot,
  Bus,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  GraduationCap,
  MessageCircle,
  MousePointer2,
  Play,
  Sparkles,
  Users,
  Wand2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const tabs = [
  'Admin Dashboard',
  'Teacher Portal',
  'Parent Portal',
  'Student App',
  'AI Analytics',
] as const;

type DemoTab = (typeof tabs)[number];

const tabConfig: Record<DemoTab, {
  headline: string;
  metric: string;
  accent: string;
  feed: string[];
  cards: Array<{ label: string; value: string; detail: string }>;
}> = {
  'Admin Dashboard': {
    headline: 'Campus command center',
    metric: '₹42.8L',
    accent: '#ef4444',
    feed: ['Fee collection crossed 84%', 'Grade 10-A attendance anomaly', '3 admission documents verified'],
    cards: [
      { label: 'Students', value: '2,847', detail: '+128 this term' },
      { label: 'Attendance', value: '94%', detail: 'Live today' },
      { label: 'AI Alerts', value: '17', detail: '4 urgent' },
    ],
  },
  'Teacher Portal': {
    headline: 'Teacher workflow studio',
    metric: '91%',
    accent: '#f97316',
    feed: ['Lesson plan generated', 'Homework pending: 24', 'Quiz average improved 8%'],
    cards: [
      { label: 'Classes', value: '6', detail: 'Today' },
      { label: 'Submissions', value: '182', detail: '38 to review' },
      { label: 'Timetable', value: 'Clear', detail: 'No conflicts' },
    ],
  },
  'Parent Portal': {
    headline: 'Connected parent experience',
    metric: '98%',
    accent: '#22c55e',
    feed: ['Bus arriving in 8 min', 'Fee receipt downloaded', 'Teacher message received'],
    cards: [
      { label: 'Child progress', value: 'A-', detail: 'Improving' },
      { label: 'Attendance', value: '96%', detail: 'This month' },
      { label: 'Messages', value: '4', detail: 'Unread' },
    ],
  },
  'Student App': {
    headline: 'Learning companion app',
    metric: '8.6',
    accent: '#111827',
    feed: ['Biology quiz unlocked', 'Assignment due tomorrow', 'Video class starts 2:30 PM'],
    cards: [
      { label: 'Assignments', value: '12', detail: '3 due soon' },
      { label: 'GPA', value: '8.6', detail: '+0.4 term' },
      { label: 'Classes', value: '5', detail: 'Today' },
    ],
  },
  'AI Analytics': {
    headline: 'Predictive intelligence layer',
    metric: '94%',
    accent: '#ef4444',
    feed: ['Defaulter risk predicted', 'Career guidance ready', 'Content moderation clean'],
    cards: [
      { label: 'Risk score', value: '94%', detail: 'Confidence' },
      { label: 'Predictions', value: '218', detail: 'This week' },
      { label: 'Reports', value: '64', detail: 'Generated' },
    ],
  },
};

const revenueData = [
  { month: 'Jun', revenue: 34, admission: 21 },
  { month: 'Jul', revenue: 42, admission: 28 },
  { month: 'Aug', revenue: 38, admission: 34 },
  { month: 'Sep', revenue: 51, admission: 44 },
  { month: 'Oct', revenue: 63, admission: 49 },
  { month: 'Nov', revenue: 58, admission: 55 },
  { month: 'Dec', revenue: 74, admission: 67 },
];

const performanceData = [
  { subject: 'Math', score: 86 },
  { subject: 'Sci', score: 78 },
  { subject: 'Eng', score: 91 },
  { subject: 'Hist', score: 73 },
  { subject: 'AI', score: 95 },
];

const pieData = [
  { name: 'Paid', value: 68 },
  { name: 'Pending', value: 21 },
  { name: 'Risk', value: 11 },
];

const callouts = [
  { label: 'AI Attendance Alerts', className: 'left-2 top-24 sm:-left-8 sm:top-32' },
  { label: 'Instant Fee Collection', className: 'right-2 top-36 sm:-right-10 sm:top-28' },
  { label: 'Parent Communication', className: 'bottom-24 left-4 sm:-left-8' },
  { label: 'Real-Time Reports', className: 'bottom-10 right-6 sm:-right-8' },
  { label: 'AI Performance Insights', className: 'left-1/2 top-3 -translate-x-1/2' },
];

export default function ProductPreviewDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>('Admin Dashboard');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement | null>(null);
  const dashboardRef = useRef<HTMLDivElement | null>(null);
  const slidesRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const active = tabConfig[activeTab];
  const heatmap = useMemo(
    () => Array.from({ length: 35 }, (_, index) => (index * 19 + activeTab.length * 11) % 100),
    [activeTab],
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (dashboardRef.current) {
        gsap.to(dashboardRef.current, {
          scale: 0.94,
          rotateX: 4,
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 20%',
            scrub: true,
          },
        });
      }

      if (slidesRef.current) {
        gsap.to(slidesRef.current, {
          xPercent: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            end: 'bottom 20%',
            scrub: true,
          },
        });
      }

      if (glowRef.current) {
        gsap.to(glowRef.current, {
          backgroundPosition: '100% 50%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTab((current) => tabs[(tabs.indexOf(current) + 1) % tabs.length]);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setMouse({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-y border-border bg-white py-20 sm:py-28"
    >
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(239,68,68,0.12), transparent 28rem), radial-gradient(circle at 80% 10%, rgba(249,115,22,0.12), transparent 28rem), linear-gradient(120deg, rgba(248,250,252,1), rgba(255,255,255,1), rgba(248,250,252,1))',
          backgroundSize: '180% 180%',
        }}
      />

      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 18 }).map((_, index) => (
          <motion.span
            key={`particle-${index}`}
            className="absolute h-1.5 w-1.5 rounded-full bg-primary/20"
            style={{ left: `${(index * 17) % 100}%`, top: `${(index * 29) % 100}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 4 + (index % 5), repeat: Infinity, delay: index * 0.12 }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-1.5 text-xs font-800 text-muted-foreground shadow-sm backdrop-blur">
            <Play size={14} className="text-primary" />
            Interactive product preview
          </div>
          <h2 className="text-4xl font-800 tracking-normal text-foreground sm:text-5xl lg:text-6xl">
            See Inkaa Campus in Action
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Everything your institution needs — beautifully connected in one intelligent platform.
          </p>
        </div>

        <div className="sticky top-24 z-10 mx-auto mt-10 flex max-w-5xl gap-2 overflow-x-auto rounded-2xl border border-border bg-white/82 p-2 shadow-card backdrop-blur-2xl">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative min-w-fit rounded-xl px-4 py-2.5 text-sm font-800 transition ${
                activeTab === tab ? 'text-white' : 'text-muted-foreground hover:bg-slate-50 hover:text-foreground'
              }`}
            >
              {activeTab === tab && (
                <motion.span
                  layoutId="preview-tab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-orange-500"
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                />
              )}
              <span className="relative">{tab}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-12 lg:mt-16">
          <div
            ref={dashboardRef}
            className="relative mx-auto max-w-6xl rounded-[2rem] border border-white/80 bg-white/74 p-3 shadow-[0_40px_120px_rgba(15,23,42,0.18)] backdrop-blur-2xl will-change-transform"
            style={{
              transform: `perspective(1100px) rotateY(${mouse.x * 5}deg) rotateX(${-mouse.y * 4}deg)`,
            }}
          >
            <div className="overflow-hidden rounded-[1.6rem] border border-border bg-slate-50">
              <div className="flex items-center justify-between border-b border-border bg-white/84 px-4 py-3 backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="hidden items-center gap-2 rounded-full border border-border bg-slate-50 px-3 py-1.5 text-xs font-800 text-slate-500 sm:flex">
                  <MousePointer2 size={13} />
                  Live campus workspace
                </div>
                <div className="flex items-center gap-2 text-xs font-800 text-slate-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                  Synced
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
                  transition={{ duration: 0.42, ease: 'easeOut' }}
                  className="grid gap-4 p-4 lg:grid-cols-[1.1fr_0.9fr_0.72fr]"
                >
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                      <div className="mb-5 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-800 uppercase tracking-wider text-slate-400">{activeTab}</p>
                          <h3 className="mt-1 text-xl font-800 text-foreground">{active.headline}</h3>
                        </div>
                        <div className="rounded-2xl bg-primary/10 px-4 py-2 text-right">
                          <p className="text-xs font-800 text-primary">Live metric</p>
                          <motion.p
                            key={active.metric}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-2xl font-800 text-foreground"
                          >
                            {active.metric}
                          </motion.p>
                        </div>
                      </div>
                      <div className="h-56">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={revenueData} margin={{ left: -24, right: 8, top: 12, bottom: 0 }}>
                            <defs>
                              <linearGradient id="previewRevenue" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor={active.accent} stopOpacity={0.32} />
                                <stop offset="100%" stopColor={active.accent} stopOpacity={0.02} />
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                            <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e5e7eb' }} />
                            <Area type="monotone" dataKey="revenue" stroke={active.accent} strokeWidth={3} fill="url(#previewRevenue)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {active.cards.map((card, index) => (
                        <motion.div
                          key={card.label}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.08 }}
                          className="rounded-2xl border border-border bg-white p-4 shadow-sm"
                        >
                          <p className="text-xs font-800 text-slate-400">{card.label}</p>
                          <p className="mt-2 text-2xl font-800 text-foreground">{card.value}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{card.detail}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                      <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-800 text-foreground">Performance graph</p>
                          <BarChartIcon />
                        </div>
                        <div className="h-40">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={performanceData}>
                              <XAxis dataKey="subject" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                              <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e5e7eb' }} />
                              <Bar dataKey="score" radius={[10, 10, 0, 0]} fill={active.accent} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-800 text-foreground">Collection split</p>
                          <CreditCard size={16} className="text-primary" />
                        </div>
                        <div className="flex items-center gap-5">
                          <div className="h-28 w-28">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie data={pieData} dataKey="value" innerRadius={34} outerRadius={52} paddingAngle={4}>
                                  {pieData.map((entry, index) => (
                                    <Cell key={entry.name} fill={['#ef4444', '#f97316', '#111827'][index]} />
                                  ))}
                                </Pie>
                              </PieChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="space-y-2 text-xs font-700 text-muted-foreground">
                            {pieData.map((item, index) => (
                              <p key={item.name} className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ['#ef4444', '#f97316', '#111827'][index] }} />
                                {item.name}: {item.value}%
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                      <div className="mb-4 flex items-center gap-2">
                        <CalendarDays size={16} className="text-primary" />
                        <p className="text-sm font-800 text-foreground">Attendance heatmap</p>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5">
                        {heatmap.map((value, index) => (
                          <motion.div
                            key={`${activeTab}-heat-${index}`}
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: index * 0.01 }}
                            className="aspect-square rounded-lg border border-white"
                            style={{ backgroundColor: `rgba(239,68,68,${0.08 + value / 140})` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm font-800 text-foreground">Notifications</p>
                        <Bell size={16} className="text-primary" />
                      </div>
                      <div className="space-y-2">
                        {active.feed.map((item, index) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, x: 22 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.14 + index * 0.12 }}
                            className="rounded-2xl border border-border bg-slate-50 p-3"
                          >
                            <p className="text-xs font-800 text-foreground">{item}</p>
                            <p className="mt-1 text-[11px] text-muted-foreground">Just now</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      animate={{ boxShadow: ['0 0 0 rgba(239,68,68,0)', '0 0 34px rgba(239,68,68,0.16)', '0 0 0 rgba(239,68,68,0)'] }}
                      transition={{ duration: 2.6, repeat: Infinity }}
                      className="rounded-2xl border border-primary/20 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                          <Bot size={17} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-800 text-foreground">AI Assistant</p>
                          <p className="text-xs text-muted-foreground">Typing campus recommendation...</p>
                        </div>
                      </div>
                      <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-xs leading-5 text-muted-foreground">
                        Recommend parent follow-up for 10-A and generate a fee recovery message with empathetic tone.
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute -right-2 bottom-0 hidden w-64 lg:block">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-[2rem] border border-slate-200 bg-slate-950 p-2 shadow-[0_30px_80px_rgba(15,23,42,0.28)]"
            >
              <div className="rounded-[1.5rem] bg-white p-4">
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-slate-200" />
                <p className="text-xs font-800 uppercase tracking-wider text-slate-400">Parent app</p>
                <h4 className="mt-1 text-lg font-800 text-foreground">Aarav is on track</h4>
                <div className="mt-4 space-y-2">
                  {[
                    { icon: Bus, text: 'Bus arriving in 8 minutes' },
                    { icon: CheckCircle2, text: 'Attendance marked present' },
                    { icon: MessageCircle, text: 'Teacher message received' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.text} className="flex items-center gap-3 rounded-2xl border border-border bg-slate-50 p-3">
                        <Icon size={16} className="text-primary" />
                        <p className="text-xs font-700 text-foreground">{item.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {callouts.map((callout, index) => (
            <motion.div
              key={callout.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`absolute hidden rounded-full border border-border bg-white/86 px-3 py-2 text-xs font-800 text-foreground shadow-lg backdrop-blur-xl md:block ${callout.className}`}
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
              {callout.label}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 overflow-hidden">
          <div ref={slidesRef} className="flex w-max gap-4 will-change-transform">
            {['Admissions Growth', 'AI Prediction Trend', 'Fee Revenue Analytics', 'Parent Communication', 'Timetable Builder', 'Live Reports'].map((item) => (
              <div key={item} className="w-72 rounded-2xl border border-border bg-white/84 p-5 shadow-sm backdrop-blur">
                <p className="text-sm font-800 text-foreground">{item}</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">Connected data, smooth workflows, and intelligent recommendations.</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center rounded-3xl border border-border bg-white/86 p-6 text-center shadow-card backdrop-blur-xl sm:p-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Wand2 size={22} />
          </div>
          <h3 className="text-2xl font-800 text-foreground">Start Your Smart Campus Journey</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Launch a connected, AI-powered campus operating system with dashboards your team will actually love using.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="/sign-up-login-screen">Start Free Trial</a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#demo">Book Demo</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function BarChartIcon() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10">
      <GraduationCap size={16} className="text-primary" />
    </div>
  );
}


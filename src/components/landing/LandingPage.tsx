'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Bot,
  Bus,
  CalendarDays,
  Check,
  ChevronDown,
  CreditCard,
  GraduationCap,
  MessageCircle,
  MousePointer2,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Wand2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductPreviewDemo from '@/components/landing/ProductPreviewDemo';

const storySections = [
  {
    kicker: 'AI Dashboard Reveal',
    title: 'A living command center for every decision.',
    text: 'Track admissions, fees, attendance, academics, communication, and AI recommendations from a single executive cockpit.',
    icon: Bot,
  },
  {
    kicker: 'Student Management Experience',
    title: 'From admission to alumni, every record stays connected.',
    text: 'Profiles, parent linking, class allocation, documents, medical history, transport, and promotion flows move as one system.',
    icon: GraduationCap,
  },
  {
    kicker: 'Attendance System Animation',
    title: 'Spot attendance risks before they become patterns.',
    text: 'Daily grids, heatmaps, late arrivals, QR capture, biometric sync, and AI anomaly alerts keep operations crisp.',
    icon: CalendarDays,
  },
  {
    kicker: 'Fees & Razorpay Showcase',
    title: 'Collection intelligence built for finance teams.',
    text: 'Installments, Razorpay orders, receipts, GST invoices, defaulter prediction, scholarships, and reconciliation-ready ledgers.',
    icon: CreditCard,
  },
  {
    kicker: 'Parent + Mobile Experience',
    title: 'Parents and students feel the campus in real time.',
    text: 'Push updates, bus tracking, homework, results, teacher chat, payments, and AI progress summaries arrive instantly.',
    icon: Users,
  },
];

const revenueData = [
  { name: 'Jun', fees: 34, admissions: 18, ai: 22 },
  { name: 'Jul', fees: 46, admissions: 28, ai: 32 },
  { name: 'Aug', fees: 42, admissions: 36, ai: 39 },
  { name: 'Sep', fees: 58, admissions: 41, ai: 54 },
  { name: 'Oct', fees: 72, admissions: 52, ai: 61 },
  { name: 'Nov', fees: 68, admissions: 59, ai: 73 },
  { name: 'Dec', fees: 84, admissions: 67, ai: 88 },
];

const pricing = [
  { name: 'Starter', price: '₹4,999', detail: 'For growing schools', points: ['Core ERP modules', 'Parent portal', 'Email support'] },
  { name: 'Growth', price: '₹14,999', detail: 'For active campuses', points: ['AI insights', 'Razorpay workflows', 'Priority onboarding'] },
  { name: 'Enterprise', price: 'Custom', detail: 'For institutions and groups', points: ['Multi-branch control', 'Custom integrations', 'Dedicated success'] },
];

const faqs = [
  ['Can Inkaa Campus run multiple branches?', 'Yes. The architecture is tenant-first with branch-level data boundaries, shared reporting, and super-admin controls.'],
  ['Is AI safe for student workflows?', 'AI outputs are designed as auditable recommendations with human approval for high-impact academic, finance, or conduct actions.'],
  ['Can we connect payments and WhatsApp?', 'The app includes Razorpay-ready APIs, webhook foundations, notification delivery tables, and WhatsApp integration structures.'],
  ['Does this work on mobile?', 'Yes. The landing page and app shell use mobile-first layouts with reduced motion intensity and responsive dashboard previews.'],
];

export default function LandingPage() {
  const rootRef = useRef<HTMLElement | null>(null);
  const heroVisualRef = useRef<HTMLDivElement | null>(null);
  const horizontalRef = useRef<HTMLDivElement | null>(null);
  const [activeStory, setActiveStory] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, { stiffness: 80, damping: 24 });
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 24 });

  const heatmap = useMemo(() => Array.from({ length: 49 }, (_, index) => (index * 23 + 31) % 100), []);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
    });

    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    const updateLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to(heroVisualRef.current, {
        scale: 0.86,
        y: -80,
        rotateX: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-hero]',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('[data-story-card]').forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveStory(index),
          onEnterBack: () => setActiveStory(index),
        });
        gsap.fromTo(
          card,
          { opacity: 0.28, y: 48, filter: 'blur(10px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            scrollTrigger: {
              trigger: card,
              start: 'top 78%',
              end: 'top 38%',
              scrub: true,
            },
          },
        );
      });

      if (horizontalRef.current) {
        gsap.to(horizontalRef.current, {
          xPercent: -44,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-horizontal-section]',
            start: 'top top',
            end: '+=1400',
            scrub: true,
            pin: true,
          },
        });
      }
    }, rootRef);

    return () => {
      gsap.ticker.remove(updateLenis);
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    mouseX.set(event.clientX - 220);
    mouseY.set(event.clientY - 220);
  };

  const ActiveIcon = storySections[activeStory]?.icon ?? Bot;

  return (
    <main ref={rootRef} onMouseMove={handleMouseMove} className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <motion.div
        className="pointer-events-none fixed z-[1] h-[440px] w-[440px] rounded-full bg-primary/12 blur-3xl"
        style={{ x: glowX, y: glowY }}
      />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/72 backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/assets/images/app_logo.png" alt="Inkaa Campus" width={38} height={38} className="rounded-xl shadow-sm" />
            <span className="text-sm font-800 sm:text-base">Inkaa Campus</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-800 text-muted-foreground md:flex">
            <a href="#story" className="hover:text-foreground">Experience</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/sign-up-login-screen">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/sign-up-login-screen">Start trial</Link>
            </Button>
          </div>
        </div>
      </header>

      <section data-hero className="relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(239,68,68,0.16),transparent_32rem),radial-gradient(circle_at_80%_0%,rgba(249,115,22,0.14),transparent_30rem),linear-gradient(180deg,#ffffff,#f8fafc)]" />
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 24 }).map((_, index) => (
            <motion.span
              key={`hero-particle-${index}`}
              className="absolute h-1.5 w-1.5 rounded-full bg-primary/20"
              style={{ left: `${(index * 13) % 100}%`, top: `${(index * 31) % 100}%` }}
              animate={{ y: [0, -24, 0], opacity: [0.15, 0.7, 0.15] }}
              transition={{ duration: 5 + (index % 6), repeat: Infinity, delay: index * 0.08 }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-1.5 text-xs font-800 text-muted-foreground shadow-sm backdrop-blur"
            >
              <Sparkles size={14} className="text-primary" />
              Cinematic AI campus operating system
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl text-5xl font-800 leading-[0.98] tracking-normal text-foreground sm:text-7xl lg:text-8xl"
            >
              Run Your Entire Campus with AI
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-xl"
            >
              Admissions, fees, attendance, academics, AI analytics, communication, and automation — all in one intelligent platform.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg" className="shadow-[0_18px_40px_rgba(239,68,68,0.22)]">
                <Link href="/sign-up-login-screen">
                  Start Free Trial
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#demo">Book Demo</a>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-12 flex items-center gap-3 text-xs font-800 uppercase tracking-[0.24em] text-slate-400"
            >
              <span className="h-10 w-px animate-pulse bg-slate-300" />
              Scroll to explore
            </motion.div>
          </div>

          <div ref={heroVisualRef} className="relative hidden will-change-transform md:block">
            <HeroDashboard heatmap={heatmap} />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-800 uppercase tracking-[0.22em] text-slate-400">Trusted by modern education teams</p>
          <div className="flex overflow-hidden">
            <motion.div
              className="flex min-w-max gap-3"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            >
              {[...['Springdale', 'Northstar College', 'Lotus Public', 'BrightPath', 'Heritage Academy', 'Metro Institute'], ...['Springdale', 'Northstar College', 'Lotus Public', 'BrightPath', 'Heritage Academy', 'Metro Institute']].map((school, index) => (
                <div key={`${school}-${index}`} className="rounded-2xl border border-border bg-slate-50 px-8 py-3 text-sm font-800 text-slate-500">
                  {school}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="story" className="relative bg-background py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-[2rem] border border-border bg-white/82 p-4 shadow-lg backdrop-blur-2xl">
              <div className="rounded-[1.5rem] border border-border bg-slate-50 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-800 uppercase tracking-wider text-slate-400">Live story mode</p>
                    <h2 className="mt-1 text-2xl font-800 text-foreground">{storySections[activeStory]?.kicker}</h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <ActiveIcon size={22} />
                  </div>
                </div>
                <StoryDashboard activeIndex={activeStory} />
              </div>
            </div>
          </div>

          <div className="space-y-28">
            {storySections.map((section) => {
              const Icon = section.icon;
              return (
                <article key={section.kicker} data-story-card className="min-h-[52vh] rounded-[2rem] border border-border bg-white p-7 shadow-card sm:p-9">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={22} />
                  </div>
                  <p className="text-xs font-800 uppercase tracking-[0.22em] text-primary">{section.kicker}</p>
                  <h3 className="mt-4 max-w-2xl text-3xl font-800 leading-tight text-foreground sm:text-5xl">{section.title}</h3>
                  <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">{section.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section data-horizontal-section className="relative h-screen overflow-hidden border-y border-border bg-white">
        <div className="flex h-full items-center">
          <div ref={horizontalRef} className="flex w-max gap-6 px-[8vw] will-change-transform">
            {[
              ['AI Insights + Predictions', Bot, 'Student risk, fee recovery, attendance anomalies, and career recommendations.'],
              ['Analytics & Reports', ShieldCheck, 'Government reports, accreditation evidence, audit trails, and campus health.'],
              ['Mobile App Experience', MessageCircle, 'Parent notifications, student assignments, bus tracking, and teacher chat.'],
              ['Timetable Builder', CalendarDays, 'Conflict detection, room planning, teacher allocation, and publishing.'],
              ['Fees & Razorpay', CreditCard, 'Payment links, invoices, receipts, scholarships, and reconciliation-ready flows.'],
            ].map(([title, Icon, text]) => {
              const CardIcon = Icon as typeof Bot;
              return (
                <motion.div
                  key={title as string}
                  whileHover={{ y: -10, rotate: -1 }}
                  className="w-[82vw] max-w-xl rounded-[2rem] border border-border bg-white p-7 shadow-lg sm:w-[520px]"
                >
                  <div className="mb-12 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <CardIcon size={22} />
                    </div>
                    <MousePointer2 size={18} className="text-slate-300" />
                  </div>
                  <h3 className="text-3xl font-800 text-foreground">{title as string}</h3>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">{text as string}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ProductPreviewDemo />

      <section id="pricing" className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-xs font-800 uppercase tracking-[0.22em] text-primary">Pricing</p>
            <h2 className="mt-4 text-4xl font-800 text-foreground sm:text-6xl">Scale from one school to a global institution.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {pricing.map((plan, index) => (
              <motion.div
                key={plan.name}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`rounded-[2rem] border bg-white p-7 shadow-card ${index === 1 ? 'border-primary/40 shadow-[0_30px_80px_rgba(239,68,68,0.16)]' : 'border-border'}`}
              >
                <p className="text-sm font-800 text-primary">{plan.name}</p>
                <p className="mt-4 text-4xl font-800 text-foreground">{plan.price}</p>
                <p className="mt-2 text-sm text-muted-foreground">{plan.detail}</p>
                <div className="mt-8 space-y-4">
                  {plan.points.map((point) => (
                    <p key={point} className="flex items-center gap-2 text-sm font-700 text-foreground">
                      <Check size={16} className="text-green-500" />
                      {point}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {['“The first ERP our team actually enjoys opening every morning.”', '“AI insights changed our fee, attendance, and academic reviews.”', '“It feels premium enough for leadership and simple enough for teachers.”'].map((quote, index) => (
            <motion.div key={quote} whileHover={{ y: -6 }} className="rounded-[2rem] border border-border bg-white p-7 shadow-sm">
              <p className="text-lg font-800 leading-8 text-foreground">{quote}</p>
              <p className="mt-6 text-sm font-700 text-muted-foreground">Institution leader {index + 1}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="demo" className="relative overflow-hidden bg-background px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(239,68,68,0.16),transparent_34rem)]" />
        <div className="relative mx-auto max-w-4xl rounded-[2.5rem] border border-border bg-white/82 p-8 shadow-lg backdrop-blur-2xl sm:p-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Wand2 size={26} />
          </div>
          <h2 className="text-4xl font-800 text-foreground sm:text-6xl">Build your intelligent campus today.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
            Launch a cinematic, connected, AI-powered SaaS experience for schools, colleges, and institutes.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/sign-up-login-screen">Start Free Trial</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/sign-up-login-screen">Book Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-4xl font-800 text-foreground">FAQ</h2>
          <div className="space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-2xl border border-border bg-white p-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-800 text-foreground">
                  {question}
                  <ChevronDown size={18} className="transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Inkaa Campus. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/sign-up-login-screen" className="hover:text-foreground">Login</Link>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
            <a href="#story" className="hover:text-foreground">Experience</a>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg transition hover:-translate-y-0.5"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
      </a>
    </main>
  );
}

function HeroDashboard({ heatmap }: { heatmap: number[] }) {
  return (
    <div className="relative">
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [0, -1, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-10 top-10 z-20 rounded-3xl border border-border bg-white/86 p-4 shadow-lg backdrop-blur-xl"
      >
        <p className="text-xs font-800 text-slate-400">AI Pulse</p>
        <p className="mt-1 text-2xl font-800 text-foreground">94%</p>
      </motion.div>
      <motion.div
        animate={{ y: [0, 16, 0], rotate: [0, 1.4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-5 bottom-10 z-20 rounded-3xl border border-border bg-white/86 p-4 shadow-lg backdrop-blur-xl"
      >
        <p className="text-xs font-800 text-slate-400">Revenue</p>
        <p className="mt-1 text-2xl font-800 text-foreground">₹42.8L</p>
      </motion.div>

      <div className="rounded-[2rem] border border-white/80 bg-white/76 p-3 shadow-[0_40px_120px_rgba(15,23,42,0.18)] backdrop-blur-2xl">
        <div className="rounded-[1.5rem] border border-border bg-slate-50 p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-800 text-foreground">Inkaa Campus OS</p>
              <p className="text-xs text-muted-foreground">Live intelligent dashboard</p>
            </div>
            <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-800 text-green-700">Live synced</div>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-800">Revenue + admissions growth</p>
                <Play size={16} className="text-primary" />
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData} margin={{ left: -22, right: 4, top: 8, bottom: 0 }}>
                    <defs>
                      <linearGradient id="heroFees" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e5e7eb' }} />
                    <Area type="monotone" dataKey="fees" stroke="#ef4444" strokeWidth={3} fill="url(#heroFees)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="space-y-4">
              {['2,847 Students', '94% Attendance', '17 AI Alerts'].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="rounded-2xl border border-border bg-white p-4 shadow-sm"
                >
                  <p className="text-xl font-800 text-foreground">{item.split(' ')[0]}</p>
                  <p className="text-xs font-700 text-muted-foreground">{item.split(' ').slice(1).join(' ')}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {heatmap.slice(0, 35).map((value, index) => (
              <div key={`hero-heat-${index}`} className="aspect-square rounded-lg" style={{ backgroundColor: `rgba(239,68,68,${0.08 + value / 140})` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StoryDashboard({ activeIndex }: { activeIndex: number }) {
  const barData = revenueData.map((item, index) => ({ ...item, value: item.ai + activeIndex * 7 + index * 2 }));

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {['Live', 'Predict', 'Automate'].map((item, index) => (
          <div key={item} className="rounded-2xl border border-border bg-white p-3">
            <p className="text-xs font-800 text-slate-400">{item}</p>
            <p className="mt-2 text-xl font-800 text-foreground">{activeIndex * 12 + 72 + index}%</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-white p-4">
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
              <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-2xl border border-primary/20 bg-white p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-sm font-800 text-foreground">AI recommendation</p>
            <p className="text-xs text-muted-foreground">Next action generated from live campus signals.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

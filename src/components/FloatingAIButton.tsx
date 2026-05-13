'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, X, Zap } from 'lucide-react';

export default function FloatingAIButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mb-3 w-[min(400px,calc(100vw-2.5rem))] rounded-3xl border border-border bg-white/88 p-4 shadow-lg backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
                <Sparkles size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-800 text-foreground">Inkaa AI Copilot</p>
                <p className="text-xs text-muted-foreground">Attendance, fees, and campus insights</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted">
              <X size={16} />
            </button>
          </div>
          <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm text-foreground">
            <div className="mb-3 flex items-center gap-2 text-xs font-800 uppercase tracking-wide text-slate-400">
              <Zap size={13} className="text-primary" />
              Smart prompts
            </div>
            <div className="space-y-2">
              {['Summarize today’s attendance risks', 'Predict this month’s fee collection', 'Draft parent update for Grade 10-A'].map((prompt) => (
                <button key={prompt} className="block w-full rounded-xl border border-border bg-white px-3 py-2 text-left text-xs font-700 text-foreground transition hover:border-primary/30 hover:shadow-sm">
                  {prompt}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-2xl border border-border bg-white p-2">
              <input className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none" placeholder="Ask Inkaa AI..." />
              <button className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <Send size={15} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
      <button
        onClick={() => setOpen((value) => !value)}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-orange-500 text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
        aria-label="Open AI assistant"
      >
        <Bot size={23} />
      </button>
    </div>
  );
}

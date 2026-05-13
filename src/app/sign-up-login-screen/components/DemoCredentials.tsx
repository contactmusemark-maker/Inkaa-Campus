'use client';

import React, { useState } from 'react';
import { Copy, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { demoCredentials } from './AuthScreen';

interface DemoCredentialsProps {
  onFill: (email: string, password: string) => void;
}

export default function DemoCredentials({ onFill }: DemoCredentialsProps) {
  const [open, setOpen] = useState(false);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied to clipboard`);
    });
  };

  return (
    <div className="mt-6 rounded-xl border border-border bg-muted/40 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-500 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
      >
        <Zap size={14} className="text-primary" />
        <span>Try with demo accounts</span>
        <span className="ml-auto">
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </span>
      </button>

      {open && (
        <div className="border-t border-border">
          <div className="px-4 py-2.5 bg-muted/30">
            <p className="text-xs text-muted-foreground">Click a role to autofill credentials, or copy individually</p>
          </div>
          <div className="divide-y divide-border">
            {demoCredentials.map((cred) => (
              <div key={`demo-${cred.role}`} className="px-4 py-2.5 hover:bg-muted/30 transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-600 text-foreground">{cred.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono-data truncate">{cred.email}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => copyToClipboard(cred.email, 'Email')}
                      className="p-1.5 rounded-md hover:bg-muted transition-colors"
                      title="Copy email"
                    >
                      <Copy size={12} className="text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => onFill(cred.email, cred.password)}
                      className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-600 hover:bg-primary/20 transition-colors"
                    >
                      Use
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2, Mail } from 'lucide-react';
import { toast } from 'sonner';
import AppLogo from '@/components/ui/AppLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createClient } from '@/lib/supabase/browser';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/sign-up-login-screen`;
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });

      if (error) throw error;
      toast.success('Password reset link sent. Check your email.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to send reset link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md flex-col justify-center">
        <Link href="/sign-up-login-screen" className="mb-8 inline-flex items-center gap-2 text-sm font-600 text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} />
          Back to sign in
        </Link>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="mb-7 flex items-center gap-3">
            <AppLogo size={38} />
            <div>
              <h1 className="text-xl font-800 text-foreground">Reset password</h1>
              <p className="text-sm text-muted-foreground">We&apos;ll send a secure recovery link.</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-600 text-foreground">Work email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="pl-9"
                  placeholder="admin@yourschool.edu"
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
              Send reset link
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}


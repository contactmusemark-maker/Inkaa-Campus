'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2, Building2, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/browser';

interface SignupFormData {
  schoolName: string;
  adminName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  plan: string;
  terms: boolean;
}

interface SignupFormProps {
  onSwitchToLogin: () => void;
}

export default function SignupForm({ onSwitchToLogin }: SignupFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>();

  const passwordValue = watch('password');

  const onSubmit = async (data: SignupFormData) => {
    setLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: data.adminName,
            phone: data.phone,
            school_name: data.schoolName,
            requested_plan: data.plan,
            role: 'school_admin',
          },
        },
      });

      if (error) throw error;
      toast.success(`Welcome to Inkaa Campus, ${data.schoolName}! Verification email sent.`);
      onSwitchToLogin();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to create campus account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-slide-up">
      <div className="mb-7">
        <h2 className="text-2xl font-700 text-foreground mb-1.5">Create your campus</h2>
        <p className="text-sm text-muted-foreground">Set up Inkaa Campus for your institution in 2 minutes</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* School name */}
        <div>
          <label className="block text-sm font-500 text-foreground mb-1.5">
            School / Institution Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="e.g. Springdale International School"
              className={`input-base pl-9 ${errors.schoolName ? 'input-error' : ''}`}
              {...register('schoolName', { required: 'Institution name is required', minLength: { value: 3, message: 'Name must be at least 3 characters' } })}
            />
          </div>
          {errors.schoolName && <p className="text-xs text-red-500 mt-1.5">{errors.schoolName.message}</p>}
        </div>

        {/* Admin name */}
        <div>
          <label className="block text-sm font-500 text-foreground mb-1.5">
            Your Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Suresh Mehta"
            className={`input-base ${errors.adminName ? 'input-error' : ''}`}
            {...register('adminName', { required: 'Your name is required' })}
          />
          {errors.adminName && <p className="text-xs text-red-500 mt-1.5">{errors.adminName.message}</p>}
        </div>

        {/* Email + Phone row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-500 text-foreground mb-1.5">
              Work Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="admin@school.com"
              className={`input-base ${errors.email ? 'input-error' : ''}`}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
              })}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-500 text-foreground mb-1.5">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              className={`input-base ${errors.phone ? 'input-error' : ''}`}
              {...register('phone', {
                required: 'Phone is required',
                pattern: { value: /^[0-9+\s-]{10,14}$/, message: 'Invalid phone' },
              })}
            />
            {errors.phone && <p className="text-xs text-red-500 mt-1.5">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Plan */}
        <div>
          <label className="block text-sm font-500 text-foreground mb-1.5">Select Plan</label>
          <p className="text-xs text-muted-foreground mb-2">Start with a 14-day free trial. No credit card required.</p>
          <select
            className="input-base"
            {...register('plan', { required: 'Please select a plan' })}
            defaultValue="growth"
          >
            <option value="starter">Starter School — ₹4,999/month (up to 500 students)</option>
            <option value="growth">Growth Campus — ₹14,999/month (up to 2,000 students)</option>
            <option value="enterprise">Enterprise University — Custom pricing</option>
          </select>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-500 text-foreground mb-1.5">
            Password <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-muted-foreground mb-1.5">Minimum 8 characters with 1 uppercase and 1 number</p>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              className={`input-base pr-10 ${errors.password ? 'input-error' : ''}`}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Minimum 8 characters' },
                pattern: { value: /^(?=.*[A-Z])(?=.*\d)/, message: 'Must include 1 uppercase and 1 number' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-red-500 mt-1.5">{errors.password.message}</p>}
        </div>

        {/* Confirm password */}
        <div>
          <label className="block text-sm font-500 text-foreground mb-1.5">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Re-enter your password"
            className={`input-base ${errors.confirmPassword ? 'input-error' : ''}`}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (v) => v === passwordValue || 'Passwords do not match',
            })}
          />
          {errors.confirmPassword && <p className="text-xs text-red-500 mt-1.5">{errors.confirmPassword.message}</p>}
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2.5">
          <input
            id="terms"
            type="checkbox"
            className="w-4 h-4 rounded accent-primary cursor-pointer mt-0.5 flex-shrink-0"
            {...register('terms', { required: 'You must accept the terms to continue' })}
          />
          <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer leading-relaxed">
            I agree to the{' '}
            <span className="text-primary font-500 hover:underline cursor-pointer">Terms of Service</span>{' '}
            and{' '}
            <span className="text-primary font-500 hover:underline cursor-pointer">Privacy Policy</span>
          </label>
        </div>
        {errors.terms && <p className="text-xs text-red-500 -mt-2">{errors.terms.message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-sm"
          style={{ minHeight: '44px' }}
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Creating your campus...
            </>
          ) : (
            <>
              <UserPlus size={16} />
              Create Campus Account
            </>
          )}
        </button>
      </form>
    </div>
  );
}

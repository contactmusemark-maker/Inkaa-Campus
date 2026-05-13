import React from 'react';

type BadgeVariant = 'active' | 'pending' | 'defaulter' | 'inactive' | 'partial' | 'info' | 'warning';

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

const variantMap: Record<BadgeVariant, string> = {
  active: 'badge-active',
  pending: 'badge-pending',
  defaulter: 'badge-defaulter',
  inactive: 'badge-inactive',
  partial: 'badge-partial',
  info: 'bg-blue-50 text-blue-700 border border-blue-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
};

export default function Badge({ variant, children, dot, className = '' }: BadgeProps) {
  return (
    <span className={`status-badge ${variantMap[variant]} ${className}`}>
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
            variant === 'active' ? 'bg-green-500' :
            variant === 'defaulter' ? 'bg-red-500' :
            variant === 'pending' ? 'bg-yellow-500' :
            variant === 'partial' ? 'bg-amber-500' :
            variant === 'warning' ? 'bg-amber-500' :
            variant === 'info'? 'bg-blue-500' : 'bg-gray-400'
          }`}
        />
      )}
      {children}
    </span>
  );
}
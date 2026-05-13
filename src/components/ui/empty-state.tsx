import type { ElementType } from 'react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon: ElementType;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-white px-6 py-10 text-center shadow-sm">
      <div className="relative mb-5 h-28 w-36">
        <div className="absolute inset-x-4 bottom-3 h-16 rounded-3xl bg-slate-100" />
        <div className="absolute left-6 top-4 h-14 w-20 rotate-[-8deg] rounded-2xl border border-border bg-white shadow-sm" />
        <div className="absolute right-4 top-7 h-16 w-20 rotate-[7deg] rounded-2xl border border-border bg-white shadow-sm" />
        <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm">
          <Icon size={24} />
        </div>
      </div>
      <h3 className="text-base font-800 text-foreground">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm" className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

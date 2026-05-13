 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function AdvancedOperationsPage() {
  return (
    <AppLayout currentPath="/advanced-operations">
      <ModuleOperationsPage module={erpModules.advanced_ops} />
    </AppLayout>
  );
}

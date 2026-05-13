 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function AiDashboardPage() {
  return (
    <AppLayout currentPath="/ai-dashboard">
      <ModuleOperationsPage module={erpModules.ai} />
    </AppLayout>
  );
}

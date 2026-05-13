 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function IntegrationsPage() {
  return (
    <AppLayout currentPath="/integrations">
      <ModuleOperationsPage module={erpModules.integrations} />
    </AppLayout>
  );
}

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function CommunicationsPage() {
  return (
    <AppLayout currentPath="/communications">
      <ModuleOperationsPage module={erpModules.communications} />
    </AppLayout>
  );
}

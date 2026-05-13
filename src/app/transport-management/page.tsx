'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function TransportManagementPage() {
  return (
    <AppLayout currentPath="/transport-management">
      <ModuleOperationsPage module={erpModules.transport} />
    </AppLayout>
  );
}

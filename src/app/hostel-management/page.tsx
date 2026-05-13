'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function HostelManagementPage() {
  return (
    <AppLayout currentPath="/hostel-management">
      <ModuleOperationsPage module={erpModules.hostel} />
    </AppLayout>
  );
}

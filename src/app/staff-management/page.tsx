'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function StaffManagementPage() {
  return (
    <AppLayout currentPath="/staff-management">
      <ModuleOperationsPage module={erpModules.staff} />
    </AppLayout>
  );
}

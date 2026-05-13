'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function AttendancePage() {
  return (
    <AppLayout currentPath="/attendance">
      <ModuleOperationsPage module={erpModules.attendance} />
    </AppLayout>
  );
}

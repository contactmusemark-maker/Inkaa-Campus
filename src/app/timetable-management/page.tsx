'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function TimetableManagementPage() {
  return (
    <AppLayout currentPath="/timetable-management">
      <ModuleOperationsPage module={erpModules.timetable} />
    </AppLayout>
  );
}

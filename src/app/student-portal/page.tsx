 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function StudentPortalPage() {
  return (
    <AppLayout currentPath="/student-portal">
      <ModuleOperationsPage module={erpModules.student_portal} />
    </AppLayout>
  );
}

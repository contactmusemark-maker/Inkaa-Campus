'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function ExamsResultsPage() {
  return (
    <AppLayout currentPath="/exams-results">
      <ModuleOperationsPage module={erpModules.exams} />
    </AppLayout>
  );
}

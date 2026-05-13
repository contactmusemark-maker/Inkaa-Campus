 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function AiAdmissionsPage() {
  return (
    <AppLayout currentPath="/ai-admissions">
      <ModuleOperationsPage module={erpModules.admissions_ai} />
    </AppLayout>
  );
}

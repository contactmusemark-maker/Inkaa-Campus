'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function LibraryManagementPage() {
  return (
    <AppLayout currentPath="/library-management">
      <ModuleOperationsPage module={erpModules.library} />
    </AppLayout>
  );
}

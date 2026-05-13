'use client';

 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function FeesFinancePage() {
  return (
    <AppLayout currentPath="/fees-finance">
      <ModuleOperationsPage module={erpModules.finance} />
    </AppLayout>
  );
}

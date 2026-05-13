 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function ComplianceReportingPage() {
  return (
    <AppLayout currentPath="/compliance-reporting">
      <ModuleOperationsPage module={erpModules.compliance} />
    </AppLayout>
  );
}

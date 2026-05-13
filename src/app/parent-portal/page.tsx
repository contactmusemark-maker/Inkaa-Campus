 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function ParentPortalPage() {
  return (
    <AppLayout currentPath="/parent-portal">
      <ModuleOperationsPage module={erpModules.parent_portal} />
    </AppLayout>
  );
}

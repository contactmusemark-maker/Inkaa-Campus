 'use client';

import AppLayout from '@/components/AppLayout';
import ModuleOperationsPage from '@/components/erp/ModuleOperationsPage';
import { erpModules } from '@/lib/erp/module-config';

export default function SuperAdminPage() {
  return (
    <AppLayout currentPath="/super-admin">
      <ModuleOperationsPage module={erpModules.super_admin} />
    </AppLayout>
  );
}

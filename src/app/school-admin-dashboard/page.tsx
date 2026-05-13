import React from 'react';
import AppLayout from '@/components/AppLayout';
import DashboardHeader from './components/DashboardHeader';
import KPIBentoGrid from './components/KPIBentoGrid';
import DashboardChartsRow from './components/DashboardChartsRow';
import AIInsightsPanel from './components/AIInsightsPanel';
import DefaultersTable from './components/DefaultersTable';
import ActivityFeed from './components/ActivityFeed';
import UpcomingExams from './components/UpcomingExams';

export default function SchoolAdminDashboardPage() {
  return (
    <AppLayout currentPath="/school-admin-dashboard">
      <DashboardHeader />
      <div className="mt-5 space-y-5">
        <KPIBentoGrid />
        <DashboardChartsRow />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2 space-y-5">
            <DefaultersTable />
          </div>
          <div className="space-y-5">
            <AIInsightsPanel />
            <UpcomingExams />
          </div>
        </div>
        <ActivityFeed />
      </div>
    </AppLayout>
  );
}
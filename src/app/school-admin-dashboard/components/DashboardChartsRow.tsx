import React from 'react';
import FeeCollectionChart from './FeeCollectionChart';
import ClassAttendanceChart from './ClassAttendanceChart';

export default function DashboardChartsRow() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
      <div className="lg:col-span-2">
        <FeeCollectionChart />
      </div>
      <div>
        <ClassAttendanceChart />
      </div>
    </div>
  );
}
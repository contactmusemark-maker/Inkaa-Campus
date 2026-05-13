import React from 'react';
import AppLayout from '@/components/AppLayout';
import StudentManagementScreen from './components/StudentManagementScreen';

export default function StudentManagementPage() {
  return (
    <AppLayout currentPath="/student-management">
      <StudentManagementScreen />
    </AppLayout>
  );
}
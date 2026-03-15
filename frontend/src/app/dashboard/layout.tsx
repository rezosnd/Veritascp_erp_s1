// app/dashboard/layout.tsx

import React from 'react';
import DashboardLayoutComponent from '@/components/layout/DashboardLayout';
import { AnalyticsOverviewProvider } from '@/context/AnalyticsOverviewContext';
import AuthProvider from '@/context/AuthProvider';
import CsrfProvider from '@/context/CsrfProvider';
import { BackupProvider } from '@/context/BackupContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CsrfProvider>
        <BackupProvider>
          <AnalyticsOverviewProvider>
            <DashboardLayoutComponent>{children}</DashboardLayoutComponent>
          </AnalyticsOverviewProvider>
        </BackupProvider>
      </CsrfProvider>
    </AuthProvider>
  );
}

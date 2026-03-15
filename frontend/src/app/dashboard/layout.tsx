// app/dashboard/layout.tsx

import React from 'react';
import DashboardLayoutComponent from '@/components/layout/DashboardLayout';
import { AnalyticsOverviewProvider } from '@/context/AnalyticsOverviewContext';
import AuthProvider from '@/context/AuthProvider';
import CsrfProvider from '@/context/CsrfProvider';
import { BackupProvider } from '@/context/BackupContext';
import { Toaster } from 'sonner';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CsrfProvider>
        <BackupProvider>
          <AnalyticsOverviewProvider>
            <DashboardLayoutComponent>{children}</DashboardLayoutComponent>
            <Toaster
              position='top-right'
              richColors
              closeButton
              duration={4000}
              toastOptions={{
                style: {
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  color: '#374151',
                },
              }}
            />
          </AnalyticsOverviewProvider>
        </BackupProvider>
      </CsrfProvider>
    </AuthProvider>
  );
}

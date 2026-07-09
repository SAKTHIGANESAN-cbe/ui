'use client';

import * as React from 'react';
import { cn } from '@/utils';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[20rem_1fr] lg:grid-cols-[20rem_1fr]">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        className={cn(
          'hidden md:flex',
          isSidebarOpen && 'flex fixed inset-y-0 left-0 z-50'
        )}
      />

      <div className="flex flex-col">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Main Content */}
        <main
          className={cn(
            'flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 gov-watermark scrollbar-thin'
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
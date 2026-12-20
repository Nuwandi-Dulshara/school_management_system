import { useState, type ReactNode } from 'react';
import { ShieldAlert, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router-dom';
import { DashboardSidebar } from '@/components/layout/DashboardSidebar';
import { DashboardTopbar } from '@/components/layout/DashboardTopbar';
import type { BreadcrumbEntry } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';

export interface DashboardLayoutProps {
  breadcrumbs?: readonly BreadcrumbEntry[];
  isDevPreview?: boolean;
  children?: ReactNode;
}

export function DashboardLayout({
  breadcrumbs,
  isDevPreview = false,
  children,
}: DashboardLayoutProps) {
  const { t } = useTranslation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const defaultBreadcrumbs: BreadcrumbEntry[] = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.layoutPreview') },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <div className="hidden lg:block">
        <DashboardSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-72 flex-col bg-card shadow-xl">
            <div className="absolute right-2 top-3">
              <Button
                variant="ghost"
                size="icon"
                aria-label={t('nav.closeMenu')}
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <DashboardSidebar
              collapsed={false}
              onToggleCollapse={() => undefined}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {isDevPreview && (
          <div className="flex items-center gap-2 border-b border-warning/40 bg-warning/15 px-4 py-2 text-xs font-medium text-foreground">
            <ShieldAlert className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
            <span>{t('dashboard.devPreviewBanner')}</span>
          </div>
        )}
        <DashboardTopbar
          breadcrumbs={breadcrumbs ?? defaultBreadcrumbs}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}


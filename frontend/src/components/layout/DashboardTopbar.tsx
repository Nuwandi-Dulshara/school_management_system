import { Bell, Menu, UserCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Breadcrumb, type BreadcrumbEntry } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export interface DashboardTopbarProps {
  breadcrumbs: readonly BreadcrumbEntry[];
  onOpenMobileSidebar: () => void;
}

export function DashboardTopbar({ breadcrumbs, onOpenMobileSidebar }: DashboardTopbarProps) {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          onClick={onOpenMobileSidebar}
          aria-label={t('nav.openMenu')}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
        <Breadcrumb items={breadcrumbs} />
      </div>

      <div className="flex items-center gap-2">
        <LanguageSelector />
        <ThemeToggle />

        <Button
          variant="outline"
          size="icon"
          aria-label={t('dashboard.notifications')}
          title={t('dashboard.notifications')}
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <UserCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">{t('dashboard.profileGuest')}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t('dashboard.profileGuest')}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/login">{t('nav.login')}</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/">{t('nav.home')}</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}


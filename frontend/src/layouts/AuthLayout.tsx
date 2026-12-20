import { Outlet } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { ThemeToggle } from '@/components/common/ThemeToggle';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="container flex h-16 items-center justify-between">
        <BrandLogo />
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </header>
      <main className="container flex flex-1 items-center justify-center py-10">
        <Outlet />
      </main>
    </div>
  );
}


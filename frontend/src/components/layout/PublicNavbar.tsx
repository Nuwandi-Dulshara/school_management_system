import { useState } from 'react';
import { LogIn, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Button } from '@/components/ui/button';
import { PUBLIC_NAV_ITEMS } from '@/config/navigation';
import { cn } from '@/lib/utils';

export function PublicNavbar() {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between gap-4">
        <BrandLogo />

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSelector />
          <ThemeToggle />
          <Button asChild size="sm">
            <Link to="/login">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{t('nav.login')}</span>
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSelector />
          <ThemeToggle />
          <Button
            variant="outline"
            size="icon"
            aria-expanded={mobileOpen}
            aria-controls="mobile-public-menu"
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-public-menu"
          aria-label="Mobile navigation"
          className="border-t bg-background px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col space-y-1">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-md px-3 py-2 text-sm font-medium',
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    )
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Button asChild className="w-full" size="sm">
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>{t('nav.login')}</span>
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}


import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { appEnv } from '@/config/env';
import { PUBLIC_NAV_ITEMS } from '@/config/navigation';

export function PublicFooter() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container grid gap-8 py-10 md:grid-cols-3">
        <div className="space-y-3">
          <BrandLogo />
          <p className="max-w-sm text-sm text-muted-foreground">{t('footer.description')}</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">{t('footer.quickLinks')}</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  to={item.path}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">{t('footer.systemLinks')}</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/login"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {t('nav.login')}
              </Link>
            </li>
            {appEnv.isDev && (
              <li>
                <Link
                  to="/dev/dashboard-preview"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t('nav.layoutPreview')}
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t py-4">
        <div className="container text-center text-xs text-muted-foreground">
          {t('footer.copyright', { year })}
        </div>
      </div>
    </footer>
  );
}


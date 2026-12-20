import { AlertOctagon, ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function ServerErrorPage() {
  const { t } = useTranslation();

  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/15 text-destructive">
        <AlertOctagon className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="font-mono text-sm font-semibold text-destructive">{t('errors.500.code')}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{t('errors.500.title')}</h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">{t('errors.500.description')}</p>
      <div className="mt-6">
        <Button asChild>
          <Link to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('errors.backHome')}</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}


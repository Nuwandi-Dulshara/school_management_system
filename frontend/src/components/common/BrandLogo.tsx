import { GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { appEnv } from '@/config/env';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  const { t } = useTranslation();

  return (
    <Link
      to="/"
      className={cn(
        'inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
        <GraduationCap className="h-5 w-5" aria-hidden="true" />
      </div>
      {!compact && (
        <div className="flex flex-col leading-tight">
          <span className="text-base font-bold tracking-tight text-foreground">
            {appEnv.appName}
          </span>
          <span className="text-[11px] font-medium text-muted-foreground">
            {t('brand.schoolPlaceholder')}
          </span>
        </div>
      )}
    </Link>
  );
}


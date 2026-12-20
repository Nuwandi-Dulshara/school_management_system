import { LayoutGrid } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Badge } from '@/components/ui/badge';
import { DASHBOARD_NAV_GROUPS } from '@/config/navigation';

export function DashboardPreviewPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const selectedId = searchParams.get('module') || 'overview';

  const matchedItem = DASHBOARD_NAV_GROUPS.flatMap((group) => group.items).find(
    (item) => item.id === selectedId,
  );

  const moduleLabel = matchedItem ? t(matchedItem.labelKey) : t('dashboard.modules.overview');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{moduleLabel}</h1>
          <p className="text-sm text-muted-foreground">{t('dashboard.shellDescription')}</p>
        </div>
        <Badge variant="warning">{t('placeholder.dashboardPhaseBadge')}</Badge>
      </div>

      <EmptyState
        icon={<LayoutGrid className="h-6 w-6" aria-hidden="true" />}
        title={`${moduleLabel} — ${t('placeholder.notImplementedBadge')}`}
        description={t('placeholder.description')}
      />
    </div>
  );
}


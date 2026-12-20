import { Activity, CheckCircle2, RefreshCw, Server } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/feedback/ErrorState';
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useSystemStatus } from '@/features/system/useSystemStatus';
import { ApiClientError } from '@/types/api';
import { formatDateTimeRegional } from '@/utils/date';

export function SystemStatusCard() {
  const { t } = useTranslation();
  const { data, isLoading, isError, error, refetch, isFetching } = useSystemStatus();

  return (
    <Card className="border-border/80">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Server className="h-5 w-5 text-primary" aria-hidden="true" />
            <CardTitle>{t('status.title')}</CardTitle>
          </div>
          <CardDescription>{t('home.statusSectionSubtitle')}</CardDescription>
        </div>

        <div className="flex items-center gap-2">
          {isLoading ? (
            <LoadingSpinner size="sm" label={t('status.checking')} />
          ) : isError ? (
            <Badge variant="destructive">{t('status.unreachable')}</Badge>
          ) : (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('status.operational')}</span>
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => void refetch()}
            disabled={isFetching}
            aria-label={t('status.retry')}
            title={t('status.retry')}
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {isLoading && (
          <div className="grid gap-4 sm:grid-cols-4" data-testid="system-status-skeleton">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        )}

        {isError && (
          <ErrorState
            title={error instanceof Error ? error.message : t('status.unreachable')}
            description={t('status.errorHint')}
            correlationId={error instanceof ApiClientError ? error.correlationId : undefined}
            retryLabel={t('status.retry')}
            onRetry={() => void refetch()}
          />
        )}

        {!isLoading && !isError && data && (
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border bg-muted/40 p-3.5">
              <dt className="text-xs font-medium text-muted-foreground">
                {t('status.application')}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">{data.applicationName}</dd>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3.5">
              <dt className="text-xs font-medium text-muted-foreground">{t('status.version')}</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-foreground">
                v{data.version}
              </dd>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3.5">
              <dt className="text-xs font-medium text-muted-foreground">
                {t('status.serviceState')}
              </dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                <Activity className="h-4 w-4" aria-hidden="true" />
                <span>{data.status}</span>
              </dd>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3.5">
              <dt className="text-xs font-medium text-muted-foreground">
                {t('status.serverTime')}
              </dt>
              <dd className="mt-1 font-mono text-xs font-medium text-foreground">
                {formatDateTimeRegional(data.timestamp)}
              </dd>
            </div>
          </dl>
        )}
      </CardContent>
    </Card>
  );
}


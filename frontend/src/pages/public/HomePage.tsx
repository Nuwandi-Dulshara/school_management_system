import { ArrowRight, Globe2, Layers, LayoutTemplate, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { appEnv } from '@/config/env';
import { REGIONAL_DEFAULTS } from '@/config/regional';
import { SystemStatusCard } from '@/features/system/SystemStatusCard';

export function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-16 py-10 sm:py-16">
      {/* Hero Section */}
      <section className="container">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Badge variant="accent" className="px-3 py-1 text-xs">
            {t('home.badge')}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {t('home.heroTitle')}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('home.heroSubtitle')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link to="/login">
                <span>{t('home.portalLogin')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/academics">{t('home.exploreAcademics')}</Link>
            </Button>
            {appEnv.isDev && (
              <Button asChild variant="ghost" size="lg">
                <Link to="/dev/dashboard-preview">
                  <LayoutTemplate className="h-4 w-4" aria-hidden="true" />
                  <span>{t('home.previewDashboardShell')}</span>
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Live Backend Status Integration */}
      <section className="container" aria-labelledby="live-status-heading">
        <h2 id="live-status-heading" className="sr-only">
          {t('home.statusSectionTitle')}
        </h2>
        <SystemStatusCard />
      </section>

      {/* Enterprise Architecture Pillars */}
      <section className="container space-y-8" aria-labelledby="pillars-heading">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <h2 id="pillars-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t('home.pillarsTitle')}
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">{t('home.pillarsSubtitle')}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <CardTitle>{t('home.pillars.architecture.title')}</CardTitle>
              <CardDescription>{t('home.pillars.architecture.description')}</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <CardTitle>{t('home.pillars.security.title')}</CardTitle>
              <CardDescription>{t('home.pillars.security.description')}</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <CardTitle>{t('home.pillars.localization.title')}</CardTitle>
              <CardDescription>{t('home.pillars.localization.description')}</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Regional & Academic Configuration Summary */}
      <section className="container">
        <Card>
          <CardHeader>
            <CardTitle>{t('regional.title')}</CardTitle>
            <CardDescription>{t('regional.subtitle')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border p-3.5">
                <dt className="text-xs text-muted-foreground">{t('regional.timezone')}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold">
                  {REGIONAL_DEFAULTS.timezone}
                </dd>
              </div>
              <div className="rounded-lg border p-3.5">
                <dt className="text-xs text-muted-foreground">{t('regional.currency')}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold">
                  {REGIONAL_DEFAULTS.currency}
                </dd>
              </div>
              <div className="rounded-lg border p-3.5">
                <dt className="text-xs text-muted-foreground">{t('regional.dateFormat')}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold">
                  {REGIONAL_DEFAULTS.displayDateFormat}
                </dd>
              </div>
              <div className="rounded-lg border p-3.5">
                <dt className="text-xs text-muted-foreground">{t('regional.grades')}</dt>
                <dd className="mt-1 text-sm font-semibold">{t('regional.gradesValue')}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2">
              {REGIONAL_DEFAULTS.educationLevels.map((level) => (
                <Badge key={level.id} variant="outline" className="px-3 py-1">
                  {t(level.labelKey)} ({level.gradeRange})
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}


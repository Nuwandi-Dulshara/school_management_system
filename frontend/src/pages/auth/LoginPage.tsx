import { ArrowLeft, LockKeyhole, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function LoginPage() {
  const { t } = useTranslation();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <LockKeyhole className="h-5 w-5" aria-hidden="true" />
          </div>
          <Badge variant="warning">{t('placeholder.authPhaseBadge')}</Badge>
        </div>
        <CardTitle className="text-2xl">{t('auth.loginTitle')}</CardTitle>
        <CardDescription>{t('auth.loginSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert variant="info">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>{t('auth.securityNoticeTitle')}</AlertTitle>
          <AlertDescription>{t('auth.securityNoticeBody')}</AlertDescription>
        </Alert>

        <Button asChild variant="outline" className="w-full">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('placeholder.backHome')}</span>
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}


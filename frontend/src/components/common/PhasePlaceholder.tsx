import { ArrowLeft, Construction } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export interface PhasePlaceholderProps {
  title: string;
  phaseBadgeText: string;
  description?: string;
}

export function PhasePlaceholder({ title, phaseBadgeText, description }: PhasePlaceholderProps) {
  const { t } = useTranslation();

  return (
    <Card className="mx-auto max-w-2xl border-dashed">
      <CardHeader className="items-start space-y-3">
        <Badge variant="warning" className="gap-1.5">
          <Construction className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{phaseBadgeText}</span>
        </Badge>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription className="text-base">
          {description ?? t('placeholder.description')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild variant="outline">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('placeholder.backHome')}</span>
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}


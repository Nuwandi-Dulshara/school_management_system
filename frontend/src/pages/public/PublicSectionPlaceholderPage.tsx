import { useTranslation } from 'react-i18next';
import { PhasePlaceholder } from '@/components/common/PhasePlaceholder';

export interface PublicSectionPlaceholderPageProps {
  titleKey: string;
}

export function PublicSectionPlaceholderPage({ titleKey }: PublicSectionPlaceholderPageProps) {
  const { t } = useTranslation();

  return (
    <div className="container py-16">
      <PhasePlaceholder
        title={t(titleKey)}
        phaseBadgeText={t('placeholder.publicPhaseBadge')}
      />
    </div>
  );
}


import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SUPPORTED_LANGUAGES, type SupportedLanguageCode } from '@/config/regional';

export function LanguageSelector() {
  const { t, i18n } = useTranslation();
  const currentCode = (i18n.language?.slice(0, 2) || 'en') as SupportedLanguageCode;
  const activeOption =
    SUPPORTED_LANGUAGES.find((lang) => lang.code === currentCode) ?? SUPPORTED_LANGUAGES[0];

  const handleSelect = (code: SupportedLanguageCode) => {
    void i18n.changeLanguage(code);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-label={t('controls.language.label')}
          className="gap-1.5"
        >
          <Languages className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>{activeOption.nativeLabel}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t('controls.language.label')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isCurrent = lang.code === activeOption.code;
          return (
            <DropdownMenuItem
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className={isCurrent ? 'bg-muted font-medium' : undefined}
            >
              <span>{lang.nativeLabel}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {lang.code.toUpperCase()}
              </span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


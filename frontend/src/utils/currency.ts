import { REGIONAL_DEFAULTS } from '@/config/regional';

export function formatCurrencyRegional(
  amount: number,
  currency: string = REGIONAL_DEFAULTS.currency,
): string {
  return new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}


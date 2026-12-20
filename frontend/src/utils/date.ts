import { REGIONAL_DEFAULTS } from '@/config/regional';

/**
 * Formats an ISO-8601 timestamp into DD/MM/YYYY HH:mm:ss in Asia/Colombo
 * (or a specified IANA timezone).
 */
export function formatDateTimeRegional(
  isoTimestamp: string,
  timeZone: string = REGIONAL_DEFAULTS.timezone,
): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    return isoTimestamp;
  }

  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}


import type { Locale } from '@/types/i18n';

const EN_SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const EN_LONG_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/**
 * Formats an ISO date string (`YYYY-MM-DD`) deterministically so SSR and browser
 * hydration always match regardless of server/client timezone or ICU locale data.
 */
export function formatPublishedDate(
  iso: string,
  locale: Locale,
  style: 'short' | 'long' = 'short',
): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso.trim());
  if (match) {
    const year = Number.parseInt(match[1], 10);
    const month = Number.parseInt(match[2], 10);
    const day = Number.parseInt(match[3], 10);

    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      if (locale === 'vi') {
        return style === 'long'
          ? `${day} tháng ${month}, ${year}`
          : `${day} thg ${month}, ${year}`;
      }
      const monthName =
        style === 'long' ? EN_LONG_MONTHS[month - 1] : EN_SHORT_MONTHS[month - 1];
      return `${monthName} ${day}, ${year}`;
    }
  }

  try {
    return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
      year: 'numeric',
      month: style === 'long' ? 'long' : 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

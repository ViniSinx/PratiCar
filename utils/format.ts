/**
 * Formatting utilities for PratiCar (BRL currency, dates).
 * Reusable across the app for consistent display.
 */

const PT_BR_LOCALE = 'pt-BR';

export interface FormatCurrencyOptions {
  /** Number of decimal places (default: 2). Use 0 for whole numbers. */
  decimals?: number;
  /** Whether to include the "R$" symbol (default: true). */
  withSymbol?: boolean;
}

/**
 * Format a number as Brazilian Real (BRL).
 * e.g. formatCurrency(1234.56) => "R$ 1.234,56"
 *      formatCurrency(90, { decimals: 0 }) => "R$ 90"
 */
export function formatCurrency(
  value: number,
  options: FormatCurrencyOptions = {}
): string {
  const { decimals = 2, withSymbol = true } = options;
  const formatted = value.toLocaleString(PT_BR_LOCALE, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return withSymbol ? `R$ ${formatted}` : formatted;
}

export type DateFormatStyle = 'short' | 'long' | 'relative' | 'time';

export interface FormatDateOptions {
  /** short: "20 FEV" | long: "20 de fevereiro de 2025" | relative: "Hoje" / "Ontem" | time: "14:00" */
  style?: DateFormatStyle;
}

/**
 * Format a date for display in pt-BR.
 * Accepts Date, ISO string, or existing display string (pass-through).
 */
export function formatDate(
  date: Date | string,
  options: FormatDateOptions = {}
): string {
  const { style = 'short' } = options;

  const d = typeof date === 'string' && !date.match(/^\d{4}-\d{2}-\d{2}/)
    ? null
    : new Date(date);

  if (d && isNaN(d.getTime())) {
    return String(date);
  }

  if (!d) {
    return String(date);
  }

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();

  switch (style) {
    case 'relative':
      if (isToday) return 'Hoje';
      if (isYesterday) return 'Ontem';
      return d.toLocaleDateString(PT_BR_LOCALE, {
        day: 'numeric',
        month: 'short',
      }).replace('.', '').toUpperCase();
    case 'long':
      return d.toLocaleDateString(PT_BR_LOCALE, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    case 'time':
      return d.toLocaleTimeString(PT_BR_LOCALE, {
        hour: '2-digit',
        minute: '2-digit',
      });
    case 'short':
    default: {
      const day = d.getDate();
      const month = d.toLocaleDateString(PT_BR_LOCALE, { month: 'short' }).replace('.', '').toUpperCase();
      return `${day} ${month}`;
    }
  }
}

/**
 * Format date and time together (e.g. "Hoje, 10:00").
 */
export function formatDateTime(date: Date | string): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return String(date);
  const datePart = formatDate(d, { style: 'relative' });
  const timePart = formatDate(d, { style: 'time' });
  return `${datePart}, ${timePart}`;
}

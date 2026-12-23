// Auto-generated Angular Pipe runtime helpers (used by 08_ast_transformation/template_transformers/pipes)

export function formatNumber(value, digitsInfo = '1.0-3', locale) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '';
  }
  const num = Number(value);
  const match = String(digitsInfo || '1.0-3').match(/^(\d+)(?:\.(\d+)(?:-(\d+))?)?$/);
  const options = {};
  if (match) {
    options.minimumIntegerDigits = Number(match[1]) || 1;
    if (match[2] !== undefined) {
      options.minimumFractionDigits = Number(match[2]);
      options.maximumFractionDigits = match[3] !== undefined ? Number(match[3]) : Number(match[2]);
    }
  }
  return num.toLocaleString(locale || undefined, options);
}

export function formatCurrency(value, currencyCode = 'USD', display = 'symbol', digitsInfo = '1.2-2', locale) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '';
  }
  const num = Number(value);
  const currencyDisplay = display === 'code' ? 'code' : display === 'symbol-narrow' ? 'narrowSymbol' : 'symbol';
  return new Intl.NumberFormat(locale || undefined, {
    style: 'currency',
    currency: currencyCode || 'USD',
    currencyDisplay,
  }).format(num);
}

export function formatDate(value, format = 'mediumDate', locale) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(locale || undefined);
}

export function formatPercent(value, digitsInfo = '1.0-0', locale) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '';
  }
  return new Intl.NumberFormat(locale || undefined, { style: 'percent' }).format(Number(value));
}

export function titleCase(value) {
  return String(value ?? '').replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}

export function sliceValue(value, start, end) {
  if (Array.isArray(value) || typeof value === 'string') {
    return value.slice(start, end);
  }
  return value;
}

export function keyValue(obj) {
  if (!obj || typeof obj !== 'object') return [];
  return Object.entries(obj).map(([key, value]) => ({ key, value }));
}

export function i18nPlural(value, pluralMap = {}) {
  const key = `=${value}`;
  return pluralMap[key] ?? pluralMap.other ?? '';
}

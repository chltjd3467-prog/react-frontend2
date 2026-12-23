const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function parseServerDate(value) {
  const hasTimeZone = /(Z|[+-]\d{2}:\d{2})$/i.test(value);
  return new Date(hasTimeZone ? value : `${value}Z`);
}

export function formatDate(value) {
  // if (!value) return '-';
  if (!iso) return "없음";
  return dateFormat.format(parseServerDate(value));
}

export function formatDate(isoDate) {
  if (!isoDate) return '—';
  try {
    const d = new Date(isoDate);
    return new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).format(d);
  } catch {
    return isoDate;
  }
}

export function formatHours(hours) {
  if (hours === null || hours === undefined) return '—';
  return `${hours}h`;
}

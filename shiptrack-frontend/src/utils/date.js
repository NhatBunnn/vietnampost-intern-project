export function formatDateTime(isoString) {
  if (!isoString) return "";

  const locale = navigator.language;
  const date = new Date(isoString);

  return date.toLocaleString(locale);
}


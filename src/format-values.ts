// Format timestamps for the Mongolian interface.
export const formatDate = (value: string) =>
  !value || Number.isNaN(new Date(value).getTime()) ? 'Огноо байхгүй' : new Intl.DateTimeFormat('mn-MN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
// Trim entries and keep the first occurrence of each list item.
export const splitList = (value: string) => [
  ...new Set(
    value
      .split(',')
      .map(item => item.trim())
      .filter(Boolean)
  ),
];

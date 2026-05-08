import { format, formatDistanceToNow } from 'date-fns';

export const formatCoord = (val, decimals = 4) =>
  val !== null && val !== undefined ? Number(val).toFixed(decimals) : '—';

export const formatSpeed = (kmh) =>
  kmh !== null && kmh !== undefined ? `${Number(kmh).toLocaleString()} km/h` : '— km/h';

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  try {
    return format(new Date(dateStr), 'MMM d, yyyy • h:mm a');
  } catch {
    return dateStr;
  }
};

export const formatRelativeTime = (dateStr) => {
  if (!dateStr) return '';
  try {
    return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
  } catch {
    return '';
  }
};

export const formatTimestamp = (ts) => {
  if (!ts) return '—';
  try {
    return format(new Date(ts), 'HH:mm:ss');
  } catch {
    return '—';
  }
};

export const truncate = (str, n = 100) =>
  str && str.length > n ? str.slice(0, n) + '…' : str || '';

const tz = 'Europe/Stockholm';

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('sv-SE', {
    timeZone: tz,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('sv-SE', { timeZone: tz, hour: '2-digit', minute: '2-digit' });

export const yearOf = (iso: string) => iso.slice(0, 4);

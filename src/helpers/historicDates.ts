const tz = 'Europe/Stockholm';

// Tider utan tidszon (t.ex. '2014-02-02T14:00' från bloggen) är redan svensk lokaltid.
const hasOffset = (iso: string) => /([+-]\d\d:\d\d|Z)$/.test(iso);
export const hasTime = (iso: string) => iso.includes('T');

const toDate = (iso: string) => {
  if (hasOffset(iso)) return { date: new Date(iso), timeZone: tz };
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return { date: new Date(Date.UTC(y, m - 1, d, 12)), timeZone: 'UTC' };
};

export const formatDate = (iso: string, precision: 'day' | 'month' = 'day') => {
  const { date, timeZone } = toDate(iso);
  return date.toLocaleDateString(
    'sv-SE',
    precision === 'month'
      ? { timeZone, month: 'long', year: 'numeric' }
      : { timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
  );
};

export const formatTime = (iso: string) =>
  hasOffset(iso)
    ? new Date(iso).toLocaleTimeString('sv-SE', { timeZone: tz, hour: '2-digit', minute: '2-digit' })
    : iso.slice(11, 16);

export const yearOf = (iso: string) => iso.slice(0, 4);

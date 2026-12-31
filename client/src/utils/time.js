// Exact Asia/Kolkata New Year 2027 countdown using Temporal when supported,
// with a DST-free fixed UTC+05:30 epoch fallback (India observes no DST).
export const TARGET_TIMEZONE = 'Asia/Kolkata';
const TARGET_EPOCH_MS = Date.parse('2027-01-01T00:00:00+05:30');

export function getCountdownTo2027() {
  if (typeof globalThis.Temporal !== 'undefined') {
    try {
      const Temporal = globalThis.Temporal;
      const now = Temporal.Now.zonedDateTimeISO(TARGET_TIMEZONE);
      const target = Temporal.PlainDate.from('2027-01-01')
        .toPlainDateTime('00:00:00')
        .toZonedDateTime(TARGET_TIMEZONE);
      const diff = now.until(target, { largestUnit: 'day', smallestUnit: 'second' });
      const reached = diff.sign <= 0;
      if (reached) {
        return { reached: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
      }
      return {
        reached: false,
        days: Math.max(0, diff.days),
        hours: Math.max(0, diff.hours),
        minutes: Math.max(0, diff.minutes),
        seconds: Math.max(0, diff.seconds),
        totalMs: Math.max(0, target.epochMilliseconds - now.epochMilliseconds),
      };
    } catch {
      // Fall through to epoch fallback
    }
  }

  const remainingMs = TARGET_EPOCH_MS - Date.now();
  if (remainingMs <= 0) {
    return { reached: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
  }
  const totalSec = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { reached: false, days, hours, minutes, seconds, totalMs: remainingMs };
}

export function getCountdownToDate(isoTimestamp) {
  const targetMs = new Date(isoTimestamp).getTime();
  const remainingMs = targetMs - Date.now();
  if (remainingMs <= 0) {
    return { reached: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSec = Math.floor(remainingMs / 1000);
  return {
    reached: false,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

export function formatKolkataNow() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: TARGET_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function pad2(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

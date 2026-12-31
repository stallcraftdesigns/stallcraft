/** Firestore timestamps arrive as {_seconds}; older records hold ISO strings. */
export function toDate(value) {
  if (!value) return null;
  const seconds = value._seconds ?? value.seconds;
  const date = typeof seconds === "number" ? new Date(seconds * 1000) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(date) {
  if (!date) return "";
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDateTime(date) {
  if (!date) return "Date not recorded";
  const time = date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  return `${formatDate(date)}, ${time}`;
}

/** "Just now", "3 hours", "5 days"; a plain date once it is over a month old. */
export function age(date, now = new Date()) {
  if (!date) return "";
  const minutes = Math.floor((now - date) / 60000);
  if (minutes < 1) return "Just now";
  const units = [
    [60, 1, "minute"],
    [1440, 60, "hour"],
    [43200, 1440, "day"],
  ];
  for (const [limit, size, unit] of units) {
    if (minutes < limit) {
      const count = Math.floor(minutes / size);
      return `${count} ${unit}${count === 1 ? "" : "s"}`;
    }
  }
  return formatDate(date);
}

/** `age` as a phrase: "5 days ago". */
export function ago(date, now) {
  const text = age(date, now);
  return /^\d+ (minute|hour|day)s?$/.test(text) ? `${text} ago` : text;
}

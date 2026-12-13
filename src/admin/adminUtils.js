/** Formatting helpers shared by the dashboard pages. */

const dateTime = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const dateOnly = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function formatDate(value, withTime = true) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return (withTime ? dateTime : dateOnly).format(date);
}

export function initialOf(name) {
  const text = String(name || "").trim();
  return text === "" ? "A" : text.charAt(0).toUpperCase();
}

export function formatFileSize(bytes) {
  const size = Number(bytes) || 0;

  if (size <= 0) return "linked image";
  if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;

  return `${Math.round(size / 1024)} KB`;
}

export function truncate(text, maxLength) {
  const value = String(text || "");

  return value.length > maxLength ? `${value.slice(0, maxLength)}…` : value;
}

export function stripWhitespace(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

const MESSAGE_KEY = "scan-vault-demo-messages";

export function readDemoMessages() {
  const stored = window.localStorage.getItem(MESSAGE_KEY);
  const parsed = stored ? JSON.parse(stored) : [];
  return Array.isArray(parsed) ? parsed : [];
}

export function saveDemoMessage(message) {
  const messages = readDemoMessages();
  const next = [{ ...message, savedAt: new Date().toISOString() }, ...messages].slice(0, 5);
  window.localStorage.setItem(MESSAGE_KEY, JSON.stringify(next));
  return next;
}

export function clearDemoMessages() {
  window.localStorage.removeItem(MESSAGE_KEY);
}

export function formatCount(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatSavedDate(isoDate) {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

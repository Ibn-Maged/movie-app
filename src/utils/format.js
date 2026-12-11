const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const languages = new Intl.DisplayNames(["en"], { type: "language" });

// 139 -> "2h 19m". Returns null when unknown so callers can hide the field.
export function formatRuntime(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

// TMDB uses 0 for "unknown".
export function formatMoney(amount) {
  return amount ? money.format(amount) : null;
}

// "en" -> "English"
export function languageName(code) {
  if (!code) return null;
  try {
    return languages.of(code);
  } catch {
    return code;
  }
}

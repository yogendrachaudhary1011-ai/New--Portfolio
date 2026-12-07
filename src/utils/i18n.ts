import type { Locale, MaybeLocalized } from "../data/types";

export function pickLocalized<T>(value: MaybeLocalized<T>, locale: Locale): T {
  if (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    "en" in value
  ) {
    return (value as { en: T; ne: T })[locale] ?? (value as { en: T }).en;
  }
  return value as T;
}

import type { Locale } from "@/types";
import { ar } from "./ar";
import { en } from "./en";
import { fr } from "./fr";

const dictionaries = { fr, en, ar } as const;

export function getDictionary(locale: Locale = "fr") {
  return dictionaries[locale] ?? fr;
}

export { fr, en, ar };

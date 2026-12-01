import type { Locale } from "@/i18n/config";

import { en, type Dictionary } from "./en";
import { km } from "./km";
import { ko } from "./ko";

export const dictionaries: Record<Locale, Dictionary> = { en, km, ko };
export type { Dictionary };

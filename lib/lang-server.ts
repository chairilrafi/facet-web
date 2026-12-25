import { cookies } from "next/headers";
import { DEFAULT_LANG, LANG_STORAGE_KEY, getCopy, type Copy, type Lang } from "./i18n";

/**
 * Bahasa aktif untuk render server (metadata/breadcrumb). Klien menyalin
 * pilihan dari localStorage ke cookie `booking.lang` (LangProvider), jadi
 * bahasa yang dipilih pengunjung ikut ke HTML/OG tag.
 */
export async function requestLang(): Promise<Lang> {
  const store = await cookies();
  const value = store.get(LANG_STORAGE_KEY)?.value;
  return value === "id" || value === "en" ? value : DEFAULT_LANG;
}

/** Copy dictionary untuk bahasa aktif request. */
export async function requestCopy(): Promise<{ lang: Lang; copy: Copy }> {
  const lang = await requestLang();
  return { lang, copy: getCopy(lang) };
}

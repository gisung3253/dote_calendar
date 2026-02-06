"use client";

import { useI18n } from "@/lib/i18n";

export default function LanguageToggle() {
  const { locale, setLocale } = useI18n();

  return (
    <button
      onClick={() => setLocale(locale === "ko" ? "en" : "ko")}
      className="text-xs text-white/40 hover:text-white/70 transition-colors duration-300 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/20 font-mono"
      title={locale === "ko" ? "Switch to English" : "한국어로 전환"}
    >
      {locale === "ko" ? "EN" : "KO"}
    </button>
  );
}

"use client";

import { Globe2 } from "lucide-react";
import { useEffect } from "react";
import { tr, type Language } from "../data/catalog";

export function LanguagePicker({ locale }: { locale: Language }) {
  useEffect(() => { document.documentElement.lang = locale === "zh" ? "zh-Hans" : locale; }, [locale]);

  return (
    <label className="language-picker">
      <Globe2 size={17} aria-hidden="true" />
      <select aria-label={tr("ဘာသာစကား", "Language", "语言")[locale]} value={locale} onChange={(event) => {
        const url = new URL(window.location.href);
        if (event.target.value === "my") url.searchParams.delete("lang");
        else url.searchParams.set("lang", event.target.value);
        window.location.assign(url);
      }}>
        <option value="my">မြန်မာ</option><option value="en">English</option><option value="zh">简体中文</option>
      </select>
    </label>
  );
}

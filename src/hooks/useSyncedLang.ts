import { useState, useEffect } from "react";

export function useSyncedLang(defaultLang: string = "es") {
  const [lang, setLang] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("lang") || defaultLang;
    }
    return defaultLang;
  });

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "lang" && e.newValue && e.newValue !== lang) {
        setLang(e.newValue);
      }
    };
    const onCustom = (e: Event) => {
      const l = (e as CustomEvent).detail;
      if (l && l !== lang) setLang(l);
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("language-change", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("language-change", onCustom);
    };
  }, [lang]);

  const changeLang = (l: string) => {
    localStorage.setItem("lang", l);
    setLang(l);
    window.dispatchEvent(new CustomEvent("language-change", { detail: l }));
  };

  return [lang, changeLang] as const;
}

import { useState, useEffect, useCallback } from "react";
import { loadingStore } from "@/store/loadingStore";

const LOADING_DELAYS = {
  INITIAL: 500,
  BEFORE_CHANGE: 300,
  AFTER_CHANGE: 600,
} as const;

export function useSyncedLang(defaultLang: string = "es") {
  const [lang, setLang] = useState(() =>
    typeof window !== "undefined"
      ? localStorage.getItem("lang") || defaultLang
      : defaultLang
  );

  // Función unificada para cambiar el idioma
  const updateLang = useCallback(
    (newLang: string, shouldStore = false) => {
      if (newLang && newLang !== lang) {
        loadingStore.setLoading(true);

        setTimeout(() => {
          if (shouldStore) {
            localStorage.setItem("lang", newLang);
            window.dispatchEvent(
              new CustomEvent("language-change", { detail: newLang })
            );
          }
          setLang(newLang);

          setTimeout(
            () => loadingStore.setLoading(false),
            shouldStore ? LOADING_DELAYS.AFTER_CHANGE : LOADING_DELAYS.INITIAL
          );
        }, LOADING_DELAYS.BEFORE_CHANGE);
      }
    },
    [lang]
  );

  // Event listeners para sincronización
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "lang" && e.newValue) {
        updateLang(e.newValue);
      }
    };

    const onCustom = (e: CustomEvent) => {
      updateLang(e.detail);
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("language-change", onCustom as EventListener);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("language-change", onCustom as EventListener);
    };
  }, [updateLang]);

  // Función pública para cambiar el idioma
  const changeLang = useCallback(
    (newLang: string) => {
      updateLang(newLang, true);
    },
    [updateLang]
  );

  return [lang, changeLang] as const;
}

import { useSyncedLang } from "@/hooks/useSyncedLang";
import { translations } from "@/data/i18n";

export default function QuoteIsland() {
  const [lang] = useSyncedLang();
  const t = translations[lang].quote;

  return (
    <section className="section quote-section">
      <div className="quote-content">
        <p className="quote-text">{t.quote}</p>
      </div>
    </section>
  );
}

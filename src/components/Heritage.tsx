"use client";

import { business } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Heritage() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section heritage">
      <div className="section-inner">
        <header className="section-head section-head-wide">
          <p className="section-eyebrow">{t.heritage.eyebrow}</p>
          <div className="heritage-lead">
            <div className="heritage-stat" aria-hidden>
              <span className="heritage-number">{business.yearsInBusiness}+</span>
              <span className="heritage-unit">{t.heritage.yearsUnit}</span>
            </div>
            <div className="heritage-copy">
              <h2>{t.heritage.title}</h2>
              <p className="heritage-summary">{t.heritage.summary}</p>
            </div>
          </div>
        </header>

        <ol className="milestone-list">
          {t.heritage.milestones.map((m) => (
            <li key={m.year + m.title} className="milestone">
              <span className="milestone-year">{m.year}</span>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

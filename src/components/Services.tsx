"use client";

import Image from "next/image";
import { serviceWardrobeImages } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section services">
      <div className="section-inner">
        <header className="section-head section-head-wide">
          <p className="section-eyebrow">{t.services.eyebrow}</p>
          <h2>{t.services.title}</h2>
          <p>{t.services.sub}</p>
        </header>

        <ul className="wardrobe-rail">
          {t.services.items.map((item, i) => {
            const src =
              serviceWardrobeImages[i % serviceWardrobeImages.length];
            return (
              <li key={item.title} className="wardrobe-card">
                <a href="#book" className="wardrobe-link">
                  <div className="wardrobe-media">
                    <Image
                      src={src}
                      alt=""
                      fill
                      className="wardrobe-img"
                      sizes="(max-width: 768px) 70vw, 28vw"
                    />
                  </div>
                  <div className="wardrobe-copy">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <span className="wardrobe-explore">
                      {t.services.explore} →
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

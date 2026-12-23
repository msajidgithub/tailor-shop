"use client";

import Image from "next/image";
import { business } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="hero">
      <div className="hero-media" aria-hidden>
        <Image
          src={business.banner}
          alt=""
          width={1600}
          height={900}
          priority
          className="hero-banner-img"
          sizes="100vw"
        />
        <div className="hero-wash" />
      </div>

      <div className="hero-content">
        <div className="hero-copy">
          <p className="hero-brand reveal">{t.hero.brand}</p>
          <h1 className="hero-headline reveal reveal-delay-1">{t.hero.headline}</h1>
          <p className="hero-eyebrow reveal reveal-delay-2">{t.hero.eyebrow}</p>
          <p className="hero-sub reveal reveal-delay-2">{t.hero.sub}</p>
          <div className="hero-cta reveal reveal-delay-3">
            <a className="btn btn-gold btn-lg" href="#book">
              {t.hero.ctaBook}
            </a>
            <a className="btn btn-ghost-border btn-lg" href="#services">
              {t.hero.ctaExplore}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

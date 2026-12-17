"use client";

import Image from "next/image";
import { business } from "@/lib/content";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand-mark">
          <Image
            src={business.logo}
            alt={business.name}
            width={44}
            height={44}
            className="brand-logo"
            priority
          />
          <span className="brand-mark-text">
            <span className="brand-mark-name">{business.shortName}</span>
            <span className="brand-mark-sub">Ladies Tailors</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary">
          <a href="#services">{t.nav.services}</a>
          <a href="#about">{t.heritage.eyebrow}</a>
          <a href="#gallery">{t.nav.gallery}</a>
          <a href="#visit">{t.nav.visit}</a>
        </nav>

        <div className="header-actions">
          <LanguageToggle />
          <a className="btn btn-gold btn-sm" href="#book">
            {t.nav.book}
          </a>
        </div>
      </div>
    </header>
  );
}

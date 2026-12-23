"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Gallery() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<GalleryCategory>("all");

  const items = useMemo(
    () =>
      filter === "all"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  );

  return (
    <section id="gallery" className="section gallery">
      <div className="section-inner">
        <header className="section-head">
          <p className="section-eyebrow">{t.gallery.eyebrow}</p>
          <h2>{t.gallery.title}</h2>
          <p>{t.gallery.sub}</p>
        </header>

        <div className="gallery-filters" role="tablist" aria-label={t.gallery.title}>
          {galleryCategories.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              className={`gallery-filter${filter === key ? " is-active" : ""}`}
              onClick={() => setFilter(key)}
            >
              {t.gallery.filters[key]}
            </button>
          ))}
        </div>

        <ul className="gallery-grid">
          {items.map((item) => (
            <li key={item.src} className="gallery-tile gallery-tile-photo">
              <Image
                src={item.src}
                alt={lang === "ur" ? item.labelUr : item.labelEn}
                fill
                className="gallery-photo"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <span>{lang === "ur" ? item.labelUr : item.labelEn}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Calendar, ChevronRight, Newspaper, Tag } from "lucide-react";

const newsItems = [
  {
    titleKey: "n1_title",
    excerptKey: "n1_excerpt",
    dateKey: "n1_date",
    category: "announcement",
  },
  {
    titleKey: "n2_title",
    excerptKey: "n2_excerpt",
    dateKey: "n2_date",
    category: "event",
  },
  {
    titleKey: "n3_title",
    excerptKey: "n3_excerpt",
    dateKey: "n3_date",
    category: "news",
  },
  {
    titleKey: "n4_title",
    excerptKey: "n4_excerpt",
    dateKey: "n4_date",
    category: "event",
  },
];

const categoryColors: Record<string, string> = {
  announcement: "badge-blue",
  event: "badge-green",
  news: "badge-amber",
};

const categoryBg: Record<string, string> = {
  announcement: "from-brand-700 to-brand-900",
  event: "from-emerald-700 to-emerald-900",
  news: "from-amber-600 to-amber-800",
};

export default function NewsPage() {
  const t = useTranslations("news");
  const [filter, setFilter] = useState("all");

  const categories = [
    { key: "all", label: t("category_all") },
    { key: "announcement", label: t("category_announcement") },
    { key: "event", label: t("category_event") },
    { key: "news", label: t("category_news") },
  ];

  const filtered =
    filter === "all" ? newsItems : newsItems.filter((n) => n.category === filter);

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <Newspaper className="w-4 h-4 text-gold-400" />
              <span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
              {t("hero_title")}
            </h1>
            <p className="text-white/75 text-lg">{t("hero_subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-6 bg-white border-b border-neutral-100 sticky top-[105px] z-30 shadow-sm">
        <div className="page-container flex items-center gap-2 flex-wrap">
          <Tag className="w-4 h-4 text-neutral-400" />
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setFilter(c.key)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === c.key
                  ? "bg-brand-700 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* News grid */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item, i) => (
              <article
                key={i}
                className="card overflow-hidden group cursor-pointer hover:-translate-y-1 transition-transform duration-200"
              >
                {/* Color bar */}
                <div
                  className={`h-2 bg-gradient-to-r ${categoryBg[item.category]}`}
                />

                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`${categoryColors[item.category]}`}>
                      {t(
                        `category_${item.category}` as
                          | "category_announcement"
                          | "category_event"
                          | "category_news"
                      )}
                    </span>
                    <div className="flex items-center gap-1.5 text-neutral-400 text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      {t(item.dateKey as "n1_date" | "n2_date" | "n3_date" | "n4_date")}
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="font-display text-xl font-bold text-neutral-900 mb-3 group-hover:text-brand-700 transition-colors leading-snug">
                    {t(item.titleKey as "n1_title" | "n2_title" | "n3_title" | "n4_title")}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-neutral-500 text-sm leading-relaxed mb-5">
                    {t(item.excerptKey as "n1_excerpt" | "n2_excerpt" | "n3_excerpt" | "n4_excerpt")}
                  </p>

                  {/* Read more */}
                  <div className="flex items-center gap-1.5 text-brand-700 text-sm font-semibold group-hover:gap-2.5 transition-all">
                    {t("read_more")}
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Download, FileText, BookOpen, BarChart3, BookMarked, Filter, Calendar, HardDrive } from "lucide-react";

const documents = [
  { titleKey: "d1_title", categoryKey: "d1_category", sizeKey: "d1_size", dateKey: "d1_date", category: "Forms",       icon: FileText },
  { titleKey: "d2_title", categoryKey: "d2_category", sizeKey: "d2_size", dateKey: "d2_date", category: "Forms",       icon: FileText },
  { titleKey: "d3_title", categoryKey: "d3_category", sizeKey: "d3_size", dateKey: "d3_date", category: "Forms",       icon: FileText },
  { titleKey: "d4_title", categoryKey: "d4_category", sizeKey: "d4_size", dateKey: "d4_date", category: "Regulations", icon: BookOpen },
  { titleKey: "d5_title", categoryKey: "d5_category", sizeKey: "d5_size", dateKey: "d5_date", category: "Regulations", icon: BookOpen },
  { titleKey: "d6_title", categoryKey: "d6_category", sizeKey: "d6_size", dateKey: "d6_date", category: "Reports",     icon: BarChart3 },
  { titleKey: "d7_title", categoryKey: "d7_category", sizeKey: "d7_size", dateKey: "d7_date", category: "Guides",      icon: BookMarked },
  { titleKey: "d8_title", categoryKey: "d8_category", sizeKey: "d8_size", dateKey: "d8_date", category: "Guides",      icon: BookMarked },
];

const categoryColors: Record<string, string> = {
  Forms:       "bg-brand-50 text-brand-700 border-brand-200",
  Formulaires: "bg-brand-50 text-brand-700 border-brand-200",
  Regulations: "bg-amber-50 text-amber-700 border-amber-200",
  Réglementations: "bg-amber-50 text-amber-700 border-amber-200",
  Reports:     "bg-purple-50 text-purple-700 border-purple-200",
  Rapports:    "bg-purple-50 text-purple-700 border-purple-200",
  Guides:      "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const catIcons: Record<string, typeof FileText> = {
  Forms: FileText, Formulaires: FileText,
  Regulations: BookOpen, Réglementations: BookOpen,
  Reports: BarChart3, Rapports: BarChart3,
  Guides: BookMarked,
};

export default function DownloadsPage() {
  const t = useTranslations("downloads");
  const [filter, setFilter] = useState("all");

  const categories = [
    { key: "all",         label: t("filter_all") },
    { key: "Forms",       label: t("filter_forms") },
    { key: "Regulations", label: t("filter_regulations") },
    { key: "Reports",     label: t("filter_reports") },
    { key: "Guides",      label: t("filter_guides") },
  ];

  const filtered = filter === "all"
    ? documents
    : documents.filter((d) => d.category === filter);

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <Download className="w-4 h-4 text-gold-400" /><span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">{t("hero_title")}</h1>
            <p className="text-white/75 text-lg">{t("hero_subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-6 bg-white border-b border-neutral-100 sticky top-[105px] z-30 shadow-sm">
        <div className="page-container flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-neutral-400" />
          {categories.map((c) => (
            <button key={c.key} onClick={() => setFilter(c.key)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === c.key ? "bg-brand-700 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}>{c.label}</button>
          ))}
          <span className="ms-auto text-sm text-neutral-400">{filtered.length} documents</span>
        </div>
      </section>

      {/* Documents list */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((doc, i) => {
              const Icon = doc.icon;
              const catLabel = t(doc.categoryKey as any);
              const catClass = categoryColors[catLabel] || categoryColors[doc.category] || "bg-neutral-100 text-neutral-600 border-neutral-200";
              const CatIcon = catIcons[catLabel] || catIcons[doc.category] || FileText;
              return (
                <div key={i} className="card p-5 group flex items-start gap-4 hover:-translate-y-0.5 transition-transform duration-200">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-100 transition-colors">
                    <Icon className="w-6 h-6 text-brand-700" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-semibold text-neutral-900 text-sm leading-snug group-hover:text-brand-700 transition-colors">
                        {t(doc.titleKey as any)}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${catClass}`}>
                        <CatIcon className="w-3 h-3" />
                        {catLabel}
                      </span>
                      <span className="flex items-center gap-1">
                        <HardDrive className="w-3 h-3" /> {t(doc.sizeKey as any)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {t(doc.dateKey as any)}
                      </span>
                    </div>
                  </div>

                  {/* Download btn */}
                  <button className="flex-shrink-0 flex items-center gap-1.5 text-brand-700 hover:text-brand-800 text-xs font-semibold border border-brand-200 hover:border-brand-400 bg-brand-50 hover:bg-brand-100 px-3 py-2 rounded-lg transition-colors">
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t("download_btn")}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

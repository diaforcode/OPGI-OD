"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { HelpCircle, ChevronDown, Search, MessageCircle, Tag } from "lucide-react";

const faqs = [
  { qKey: "q1", aKey: "a1", catKey: "c1", category: "Eligibility" },
  { qKey: "q2", aKey: "a2", catKey: "c2", category: "Procedures" },
  { qKey: "q3", aKey: "a3", catKey: "c3", category: "Types" },
  { qKey: "q4", aKey: "a4", catKey: "c4", category: "Payment" },
  { qKey: "q5", aKey: "a5", catKey: "c5", category: "Maintenance" },
  { qKey: "q6", aKey: "a6", catKey: "c6", category: "Eligibility" },
  { qKey: "q7", aKey: "a7", catKey: "c7", category: "Procedures" },
  { qKey: "q8", aKey: "a8", catKey: "c8", category: "Procedures" },
];

const catColors: Record<string, string> = {
  Eligibility: "badge-blue",
  Procedures:  "badge-green",
  Types:       "badge-amber",
  Payment:     "badge-gray",
  Maintenance: "badge-gray",
};

export default function FAQPage() {
  const t = useTranslations("faq");
  const nt = useTranslations("nav");
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("all");
  const [openItem, setOpenItem] = useState<number | null>(null);

  const categories = [
    { key: "all",         label: t("filter_all") },
    { key: "Eligibility", label: t("filter_eligibility") },
    { key: "Procedures",  label: t("filter_process") },
    { key: "Types",       label: t("filter_types") },
    { key: "Payment",     label: t("filter_payment") },
    { key: "Maintenance", label: t("filter_maintenance") },
  ];

  const filtered = faqs.filter((faq) => {
    const q = t(faq.qKey as any).toLowerCase();
    const a = t(faq.aKey as any).toLowerCase();
    const matchSearch = search === "" || q.includes(search.toLowerCase()) || a.includes(search.toLowerCase());
    const matchFilter = filter === "all" || faq.category === filter;
    return matchSearch && matchFilter;
  });

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <HelpCircle className="w-4 h-4 text-gold-400" /><span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">{t("hero_title")}</h1>
            <p className="text-white/75 text-lg mb-8">{t("hero_subtitle")}</p>

            {/* Search in hero */}
            <div className="relative max-w-xl">
              <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder={t("search_placeholder")}
                className="w-full ps-11 pe-4 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:bg-white/20 transition-colors" />
            </div>
          </div>
        </div>
      </section>

      {/* Category filter */}
      <section className="py-6 bg-white border-b border-neutral-100 sticky top-[105px] z-30 shadow-sm">
        <div className="page-container flex items-center gap-2 flex-wrap">
          <Tag className="w-4 h-4 text-neutral-400" />
          {categories.map((c) => (
            <button key={c.key} onClick={() => setFilter(c.key)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === c.key ? "bg-brand-700 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}>{c.label}</button>
          ))}
          <span className="ms-auto text-sm text-neutral-400">{filtered.length} questions</span>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container max-w-3xl mx-auto">
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-neutral-400">
                <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>Aucune question trouvée.</p>
              </div>
            ) : (
              filtered.map((faq, i) => {
                const isOpen = openItem === i;
                const catLabel = t(faq.catKey as any);
                const catClass = catColors[faq.category] || "badge-gray";
                return (
                  <div key={i} className={`card overflow-hidden transition-all ${isOpen ? "shadow-md" : ""}`}>
                    <button onClick={() => setOpenItem(isOpen ? null : i)}
                      className="w-full flex items-start justify-between gap-4 p-6 text-start hover:bg-neutral-50 transition-colors">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span className={`badge text-xs flex-shrink-0 mt-0.5 ${catClass}`}>{catLabel}</span>
                        <span className="font-semibold text-neutral-900 leading-snug">{t(faq.qKey as any)}</span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform mt-0.5 ${isOpen ? "rotate-180" : ""}`} />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 border-t border-neutral-50">
                        <p className="text-neutral-600 text-sm leading-relaxed pt-4">{t(faq.aKey as any)}</p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Still have a question */}
          <div className="mt-12 text-center">
            <div className="inline-flex flex-col items-center gap-4 p-8 bg-white rounded-2xl border border-neutral-100 shadow-sm max-w-sm mx-auto">
              <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center">
                <MessageCircle className="w-7 h-7 text-brand-700" />
              </div>
              <div>
                <p className="font-display font-bold text-neutral-900 mb-1">{t("still_question")}</p>
                <p className="text-neutral-500 text-sm">Notre équipe est disponible pour vous aider.</p>
              </div>
              <Link href="../contact" className="btn-primary text-sm">
                {t("contact_us")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

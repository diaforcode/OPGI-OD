"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FileText, Calendar, Clock, Download, Filter, AlertCircle, Phone } from "lucide-react";

const tenders = [
  { titleKey: "t1_title", refKey: "t1_ref", typeKey: "t1_type", deadlineKey: "t1_deadline", dateKey: "t1_date", lotsKey: "t1_lots", status: "open",   type: "Construction" },
  { titleKey: "t2_title", refKey: "t2_ref", typeKey: "t2_type", deadlineKey: "t2_deadline", dateKey: "t2_date", lotsKey: "t2_lots", status: "open",   type: "Maintenance" },
  { titleKey: "t3_title", refKey: "t3_ref", typeKey: "t3_type", deadlineKey: "t3_deadline", dateKey: "t3_date", lotsKey: "t3_lots", status: "open",   type: "Services" },
  { titleKey: "t4_title", refKey: "t4_ref", typeKey: "t4_type", deadlineKey: "t4_deadline", dateKey: "t4_date", lotsKey: "t4_lots", status: "closed", type: "Construction" },
];

const typeColors: Record<string, string> = {
  Construction: "badge-blue",
  Maintenance:  "badge-amber",
  Services:     "badge-green",
};

export default function TendersPage() {
  const t = useTranslations("tenders");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter,   setTypeFilter]   = useState("all");

  const statusFilters = [
    { key: "all",    label: t("filter_all") },
    { key: "open",   label: t("filter_open") },
    { key: "closed", label: t("filter_closed") },
  ];

  const typeFilters = [
    { key: "all",          label: t("filter_all") },
    { key: "Construction", label: t("filter_construction") },
    { key: "Maintenance",  label: t("filter_maintenance") },
    { key: "Services",     label: t("filter_services") },
  ];

  const filtered = tenders.filter((td) =>
    (statusFilter === "all" || td.status === statusFilter) &&
    (typeFilter   === "all" || td.type   === typeFilter)
  );

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <FileText className="w-4 h-4 text-gold-400" /><span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">{t("hero_title")}</h1>
            <p className="text-white/75 text-lg">{t("hero_subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Notice banner */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="page-container py-3 flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <p className="text-amber-800 text-sm">{t("notice")}</p>
        </div>
      </div>

      {/* Filters */}
      <section className="py-6 bg-white border-b border-neutral-100 sticky top-[105px] z-30 shadow-sm">
        <div className="page-container flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-neutral-400" />
            <div className="flex gap-1.5 flex-wrap">
              {statusFilters.map((f) => (
                <button key={f.key} onClick={() => setStatusFilter(f.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    statusFilter === f.key ? "bg-brand-700 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  }`}>{f.label}</button>
              ))}
            </div>
          </div>
          <div className="h-5 w-px bg-neutral-200 hidden sm:block" />
          <div className="flex gap-1.5 flex-wrap">
            {typeFilters.map((f) => (
              <button key={f.key} onClick={() => setTypeFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  typeFilter === f.key ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}>{f.label}</button>
            ))}
          </div>
          <span className="ms-auto text-sm text-neutral-400">{filtered.length} AO</span>
        </div>
      </section>

      {/* Tenders list */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container space-y-5">
          {filtered.map((td, i) => (
            <div key={i} className="card p-6 group">
              <div className="flex flex-col lg:flex-row lg:items-start gap-5">
                {/* Status indicator */}
                <div className={`flex-shrink-0 w-3 h-3 rounded-full mt-1.5 ${td.status === "open" ? "bg-emerald-500" : "bg-neutral-300"}`} />

                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`badge text-xs ${td.status === "open" ? "badge-green" : "badge-gray"}`}>
                      {td.status === "open" ? t("status_open") : t("status_closed")}
                    </span>
                    <span className={`badge text-xs ${typeColors[td.type]}`}>
                      {t(td.typeKey as any)}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">
                      {t("ref")}: {t(td.refKey as any)}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-neutral-900 mb-3 group-hover:text-brand-700 transition-colors">
                    {t(td.titleKey as any)}
                  </h3>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-5 text-sm text-neutral-500">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{t("published")}: {t(td.dateKey as any)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span className={td.status === "open" ? "text-amber-600 font-medium" : ""}>
                        {t("deadline")}: {t(td.deadlineKey as any)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{t("lot")}: {t(td.lotsKey as any)}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row lg:flex-col gap-2 flex-shrink-0">
                  {td.status === "open" ? (
                    <button className="btn-primary text-sm py-2 px-4">
                      <Download className="w-3.5 h-3.5" /> {t("download_dce")}
                    </button>
                  ) : (
                    <button className="btn-outline text-sm py-2 px-4 opacity-60 cursor-default">
                      {t("download_results")}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-neutral-400">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>Aucun appel d'offres trouvé.</p>
            </div>
          )}
        </div>

        {/* Contact info */}
        <div className="page-container mt-10">
          <div className="bg-brand-900 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-white">
            <Phone className="w-8 h-8 text-gold-400 flex-shrink-0" />
            <p className="text-white/80 text-sm text-center sm:text-start">{t("contact_info")}</p>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin, Home, Filter, Building, Calendar, Layers } from "lucide-react";

const projects = [
  { nameKey: "p1_name", locationKey: "p1_location", type: "LSP",    unitsKey: "p1_units", status: "ongoing",   progress: 65,  floors: 5, delivery: "T4 2025" },
  { nameKey: "p2_name", locationKey: "p2_location", type: "Social", unitsKey: "p2_units", status: "ongoing",   progress: 40,  floors: 4, delivery: "T2 2026" },
  { nameKey: "p3_name", locationKey: "p3_location", type: "AADL",   unitsKey: "p3_units", status: "ongoing",   progress: 20,  floors: 6, delivery: "T1 2027" },
  { nameKey: "p4_name", locationKey: "p4_location", type: "LSP",    unitsKey: "p4_units", status: "completed", progress: 100, floors: 4, delivery: "2023" },
  { nameKey: "p5_name", locationKey: "p5_location", type: "Social", unitsKey: "p5_units", status: "completed", progress: 100, floors: 5, delivery: "2022" },
  { nameKey: "p6_name", locationKey: "p6_location", type: "AADL",   unitsKey: "p6_units", status: "ongoing",   progress: 55,  floors: 7, delivery: "T3 2025" },
];

const typeColors: Record<string, string> = {
  LSP: "badge-blue", Social: "badge-green", AADL: "badge-amber",
};

export default function ProjectsPage() {
  const t = useTranslations("projects");
  const [typeFilter,   setTypeFilter]   = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const typeFilters = [
    { key: "all",    label: t("filter_all") },
    { key: "LSP",    label: t("filter_lsp") },
    { key: "Social", label: t("filter_social") },
    { key: "AADL",   label: t("filter_aadl") },
  ];
  const statusFilters = [
    { key: "all",       label: t("filter_all") },
    { key: "ongoing",   label: t("filter_ongoing") },
    { key: "completed", label: t("filter_completed") },
  ];

  const filtered = projects.filter((p) =>
    (typeFilter   === "all" || p.type   === typeFilter) &&
    (statusFilter === "all" || p.status === statusFilter)
  );

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <Building className="w-4 h-4 text-gold-400" /><span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">{t("hero_title")}</h1>
            <p className="text-white/75 text-lg">{t("hero_subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-neutral-100 sticky top-[105px] z-30 shadow-sm">
        <div className="page-container flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-neutral-400" />
            <div className="flex gap-1.5 flex-wrap">
              {typeFilters.map((f) => (
                <button key={f.key} onClick={() => setTypeFilter(f.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    typeFilter === f.key ? "bg-brand-700 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  }`}>{f.label}</button>
              ))}
            </div>
          </div>
          <div className="h-6 w-px bg-neutral-200 hidden sm:block" />
          <div className="flex gap-1.5 flex-wrap">
            {statusFilters.map((f) => (
              <button key={f.key} onClick={() => setStatusFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === f.key ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}>{f.label}</button>
            ))}
          </div>
          <span className="ms-auto text-sm text-neutral-400">{filtered.length} projets</span>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj, i) => (
              <div key={i} className="card overflow-hidden group hover:-translate-y-1 transition-transform duration-200">
                {/* Visual */}
                <div className="h-48 bg-gradient-to-br from-brand-700 to-brand-950 relative overflow-hidden">
                  {/* Building silhouette based on floors */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center pb-2 gap-1">
                    {Array.from({ length: Math.min(proj.floors, 7) }).map((_, fi) => (
                      <div key={fi} className="w-6 bg-white/15 rounded-t-sm"
                        style={{ height: `${20 + fi * 6}px` }} />
                    ))}
                  </div>
                  <div className="absolute top-3 start-3">
                    <span className={`badge text-xs ${proj.status === "completed" ? "badge-green" : "badge-blue"}`}>
                      {proj.status === "completed" ? t("status_completed") : t("status_ongoing")}
                    </span>
                  </div>
                  <div className="absolute top-3 end-3">
                    <span className={`badge text-xs ${typeColors[proj.type]}`}>{proj.type}</span>
                  </div>
                  <div className="absolute bottom-3 end-3 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-1.5 text-white text-xs font-medium flex items-center gap-1">
                    <Home className="w-3 h-3" />
                    {t(proj.unitsKey as any)} {t("units")}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display font-semibold text-neutral-900 mb-2 group-hover:text-brand-700 transition-colors">
                    {t(proj.nameKey as any)}
                  </h3>

                  {/* Meta info */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center gap-1.5 text-sm text-neutral-500">
                      <MapPin className="w-3.5 h-3.5 text-brand-400" />
                      {t(proj.locationKey as any)}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-sm text-neutral-500">
                        <Layers className="w-3.5 h-3.5 text-brand-400" />
                        {proj.floors} {proj.floors === 1 ? "étage" : "étages"}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-neutral-500">
                        <Calendar className="w-3.5 h-3.5 text-brand-400" />
                        {proj.status === "completed" ? proj.delivery : `Livraison ${proj.delivery}`}
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex justify-between text-xs text-neutral-500 mb-1.5">
                      <span>{proj.status === "completed" ? t("status_completed") : t("status_ongoing")}</span>
                      <span className="font-semibold text-neutral-700">{proj.progress}%</span>
                    </div>
                    <div className="w-full bg-neutral-100 rounded-full h-2">
                      <div className={`h-2 rounded-full transition-all duration-500 ${
                        proj.status === "completed" ? "bg-emerald-500" : "bg-brand-600"
                      }`} style={{ width: `${proj.progress}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Building, MapPin, Calendar, Filter, Home } from "lucide-react";

const estates = [
  { nameKey: "c1_name", communeKey: "c1_commune", unitsKey: "c1_units", typeKey: "c1_type", yearKey: "c1_year", commune: "Ouled Djellal" },
  { nameKey: "c2_name", communeKey: "c2_commune", unitsKey: "c2_units", typeKey: "c2_type", yearKey: "c2_year", commune: "Sidi Khaled" },
  { nameKey: "c3_name", communeKey: "c3_commune", unitsKey: "c3_units", typeKey: "c3_type", yearKey: "c3_year", commune: "Ouled Djellal" },
  { nameKey: "c4_name", communeKey: "c4_commune", unitsKey: "c4_units", typeKey: "c4_type", yearKey: "c4_year", commune: "Doucen" },
  { nameKey: "c5_name", communeKey: "c5_commune", unitsKey: "c5_units", typeKey: "c5_type", yearKey: "c5_year", commune: "Ouled Djellal" },
  { nameKey: "c6_name", communeKey: "c6_commune", unitsKey: "c6_units", typeKey: "c6_type", yearKey: "c6_year", commune: "Ras El Miad" },
];

const typeColors: Record<string, string> = { LSP: "badge-blue", LPL: "badge-green", AADL: "badge-amber" };
const communes = ["Ouled Djellal", "Sidi Khaled", "Doucen", "Ras El Miad"];

export default function ParcPage() {
  const t = useTranslations("parc");
  const [communeFilter, setCommuneFilter] = useState("all");

  const filtered = communeFilter === "all"
    ? estates
    : estates.filter((e) => e.commune === communeFilter);

  const totalUnits = estates.reduce((sum, e) => sum + parseInt(t(e.unitsKey as any)), 0);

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

      {/* Stats */}
      <section className="py-8 bg-white border-b border-neutral-100">
        <div className="page-container">
          <div className="grid grid-cols-3 gap-6 max-w-lg">
            {[
              { value: totalUnits.toString(), label: t("total_units") },
              { value: estates.length.toString(), label: t("total_cites") },
              { value: communes.length.toString(), label: t("total_communes") },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-3xl font-bold text-brand-700">{stat.value}</div>
                <div className="text-neutral-500 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-6 bg-white border-b border-neutral-100 sticky top-[105px] z-30 shadow-sm">
        <div className="page-container flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-neutral-400" />
          <button onClick={() => setCommuneFilter("all")}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              communeFilter === "all" ? "bg-brand-700 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
            }`}>{t("filter_all")}</button>
          {communes.map((c) => (
            <button key={c} onClick={() => setCommuneFilter(c)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                communeFilter === c ? "bg-brand-700 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}>{c}</button>
          ))}
          <span className="ms-auto text-sm text-neutral-400">{filtered.length} {t("total_cites").toLowerCase()}</span>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((estate, i) => (
              <div key={i} className="card overflow-hidden group hover:-translate-y-1 transition-transform duration-200">
                {/* Visual */}
                <div className="h-40 bg-gradient-to-br from-brand-700 to-brand-950 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building className="w-16 h-16 text-white/10" />
                  </div>
                  <div className="absolute inset-0 opacity-5"
                    style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 18px, white 18px, white 19px), repeating-linear-gradient(90deg, transparent, transparent 18px, white 18px, white 19px)` }} />
                  <div className="absolute top-3 end-3">
                    <span className={`badge text-xs ${typeColors[t(estate.typeKey as any)] || "badge-gray"}`}>
                      {t(estate.typeKey as any)}
                    </span>
                  </div>
                  <div className="absolute bottom-3 start-3 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-1.5 text-white text-xs font-medium flex items-center gap-1">
                    <Home className="w-3 h-3" />
                    {t(estate.unitsKey as any)} {t("units")}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-neutral-900 mb-3 group-hover:text-brand-700 transition-colors">
                    {t(estate.nameKey as any)}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                      <MapPin className="w-3.5 h-3.5 text-brand-400" />
                      <span>{t("commune")}: <strong className="text-neutral-700">{t(estate.communeKey as any)}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                      <Calendar className="w-3.5 h-3.5 text-brand-400" />
                      <span>
                        {t("total_units").split(" ")[0]}: <strong className="text-neutral-700">{t(estate.unitsKey as any)}</strong>
                        &nbsp;·&nbsp;{t(estate.yearKey as any)}
                      </span>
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

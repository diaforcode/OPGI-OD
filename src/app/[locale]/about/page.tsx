import { useTranslations } from "next-intl";
import { Shield, Users, Target, Star, Building2 } from "lucide-react";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  return <AboutContent locale={locale} />;
}

function AboutContent({ locale: _locale }: { locale: string }) {
  const t = useTranslations("about");

  const values = [
    { key: "v1", icon: Shield, color: "text-brand-600 bg-brand-50" },
    { key: "v2", icon: Users, color: "text-emerald-600 bg-emerald-50" },
    { key: "v3", icon: Target, color: "text-amber-600 bg-amber-50" },
    { key: "v4", icon: Star, color: "text-purple-600 bg-purple-50" },
  ];

  const departments = [
    t("dept1"),
    t("dept2"),
    t("dept3"),
    t("dept4"),
  ];

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <Building2 className="w-4 h-4 text-gold-400" />
              <span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
              {t("hero_title")}
            </h1>
            <p className="text-white/75 text-lg leading-relaxed">
              {t("hero_subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* History + Mission */}
      <section className="section-padding bg-white">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* History */}
            <div>
              <div className="gold-divider mb-4" />
              <h2 className="font-display text-3xl font-bold text-neutral-900 mb-5">
                {t("history_title")}
              </h2>
              <p className="text-neutral-600 leading-relaxed text-base">
                {t("history_text")}
              </p>

              {/* Timeline decoration */}
              <div className="mt-8 space-y-4">
                {[
                  {
                    year: "1991",
                    label:
                      _locale === "ar"
                        ? "تأسيس الديوان"
                        : _locale === "en"
                        ? "Office founded"
                        : "Création de l'office",
                  },
                  {
                    year: "2000",
                    label:
                      _locale === "ar"
                        ? "أول 500 وحدة سكنية"
                        : _locale === "en"
                        ? "First 500 housing units"
                        : "Premiers 500 logements livrés",
                  },
                  {
                    year: "2010",
                    label:
                      _locale === "ar"
                        ? "برامج AADL وLSP"
                        : _locale === "en"
                        ? "AADL & LSP programs launched"
                        : "Lancement des programmes AADL & LSP",
                  },
                  {
                    year: "2024",
                    label:
                      _locale === "ar"
                        ? "+2400 وحدة سكنية منجزة"
                        : _locale === "en"
                        ? "2,400+ units completed"
                        : "2 400+ logements réalisés",
                  },
                ].map((item) => (
                  <div key={item.year} className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-16 h-8 bg-brand-700 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {item.year}
                      </span>
                    </div>
                    <div className="h-px flex-1 bg-neutral-100" />
                    <span className="text-neutral-600 text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission */}
            <div>
              <div className="gold-divider mb-4" />
              <h2 className="font-display text-3xl font-bold text-neutral-900 mb-5">
                {t("mission_title")}
              </h2>
              <p className="text-neutral-600 leading-relaxed text-base mb-8">
                {t("mission_text")}
              </p>

              {/* Mission visual */}
              <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white relative overflow-hidden">
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full" />
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-white/5 rounded-full" />
                <Building2 className="w-12 h-12 text-gold-400 mb-4" />
                <blockquote className="text-white/90 text-base italic leading-relaxed relative z-10">
                  {_locale === "ar"
                    ? "\"نبني أكثر من مجرد مساكن – نبني مجتمعات.\""
                    : _locale === "en"
                    ? "\"We build more than housing – we build communities.\""
                    : "\"Nous construisons plus que des logements – nous construisons des communautés.\""}
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="text-center mb-12">
            <div className="gold-divider mx-auto mb-4" />
            <h2 className="section-title mb-3">{t("values_title")}</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.key}
                  className="card p-6 text-center group hover:-translate-y-1 transition-transform duration-200"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${v.color} flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-neutral-900 text-lg">
                    {t(v.key as "v1" | "v2" | "v3" | "v4")}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Org chart */}
      <section className="section-padding bg-white">
        <div className="page-container">
          <div className="text-center mb-12">
            <div className="gold-divider mx-auto mb-4" />
            <h2 className="section-title mb-3">{t("org_title")}</h2>
            <p className="section-subtitle mx-auto">{t("org_subtitle")}</p>
          </div>

          {/* Simple org chart */}
          <div className="flex flex-col items-center gap-6 max-w-3xl mx-auto">
            {/* Director */}
            <div className="bg-brand-700 text-white rounded-2xl px-8 py-4 text-center shadow-lg">
              <Building2 className="w-6 h-6 mx-auto mb-1 text-gold-400" />
              <p className="font-semibold">{t("director")}</p>
            </div>

            {/* Connector */}
            <div className="w-px h-8 bg-neutral-200" />

            {/* Departments */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
              {departments.map((dept, i) => (
                <div
                  key={i}
                  className="card p-4 text-center border-t-4 border-t-brand-600"
                >
                  <p className="text-neutral-700 font-medium text-sm leading-snug">
                    {dept}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

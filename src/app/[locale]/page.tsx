import { useTranslations } from "next-intl";
import Link from "next/link";
import {
  ArrowRight, Building, Users, BarChart3, Home, CheckCircle,
  ChevronRight, MapPin, Calendar, FileText, CreditCard,
  AlertCircle, Download, Map,
} from "lucide-react";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <HomeContent locale={locale} />;
}

function HomeContent({ locale }: { locale: string }) {
  const t = useTranslations();

  const services = [
    { icon: Building,  title: t("home.services.s1_title"), desc: t("home.services.s1_desc"), color: "bg-brand-50 text-brand-700" },
    { icon: Home,      title: t("home.services.s2_title"), desc: t("home.services.s2_desc"), color: "bg-emerald-50 text-emerald-700" },
    { icon: Users,     title: t("home.services.s3_title"), desc: t("home.services.s3_desc"), color: "bg-amber-50 text-amber-700" },
    { icon: BarChart3, title: t("home.services.s4_title"), desc: t("home.services.s4_desc"), color: "bg-purple-50 text-purple-700" },
  ];

  const quickAccess = [
    { icon: FileText,   href: "/citizen", color: "bg-brand-700",   title: t("home.quick_access.btn1_title"), desc: t("home.quick_access.btn1_desc") },
    { icon: CreditCard, href: "/citizen", color: "bg-emerald-600", title: t("home.quick_access.btn2_title"), desc: t("home.quick_access.btn2_desc") },
    { icon: AlertCircle,href: "/citizen", color: "bg-amber-500",   title: t("home.quick_access.btn3_title"), desc: t("home.quick_access.btn3_desc") },
    { icon: Download,   href: "/downloads", color: "bg-purple-600", title: t("home.quick_access.btn4_title"), desc: t("home.quick_access.btn4_desc") },
  ];

  const communes: string[] = t.raw("home.coverage.communes") as string[];

  const featuredProjects = [
    { nameKey: "p1_name", locationKey: "p1_location", unitsKey: "p1_units", status: "ongoing",   progress: 65  },
    { nameKey: "p2_name", locationKey: "p2_location", unitsKey: "p2_units", status: "ongoing",   progress: 40  },
    { nameKey: "p5_name", locationKey: "p5_location", unitsKey: "p5_units", status: "completed", progress: 100 },
  ];

  const newsItems = [
    { titleKey: "n1_title", excerptKey: "n1_excerpt", dateKey: "n1_date", category: "announcement" },
    { titleKey: "n2_title", excerptKey: "n2_excerpt", dateKey: "n2_date", category: "event" },
    { titleKey: "n3_title", excerptKey: "n3_excerpt", dateKey: "n3_date", category: "news" },
  ];

  const categoryColors: Record<string, string> = {
    announcement: "badge-blue", event: "badge-green", news: "badge-amber",
  };
  const categoryLabels: Record<string, string> = {
    announcement: t("news.category_announcement"),
    event:        t("news.category_event"),
    news:         t("news.category_news"),
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-gradient pt-36 pb-20 lg:pt-44 lg:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-600/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-brand-800/30 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
        </div>
        <div className="page-container relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">{t("home.hero.badge")}</span>
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {t("home.hero.title")}{" "}
              <span className="text-gold-400">{t("home.hero.titleHighlight")}</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-2xl">{t("home.hero.subtitle")}</p>
            <div className="flex flex-wrap gap-4">
              <Link href={`/${locale}/projects`} className="btn-primary">
                {t("home.hero.cta_primary")} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href={`/${locale}/contact`} className="btn-secondary">{t("home.hero.cta_secondary")}</Link>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl">
            {[
              { value: t("home.hero.stat1_value"), label: t("home.hero.stat1_label") },
              { value: t("home.hero.stat2_value"), label: t("home.hero.stat2_label") },
              { value: t("home.hero.stat3_value"), label: t("home.hero.stat3_label") },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-3xl font-bold text-gold-400">{stat.value}</div>
                <div className="text-white/60 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK ACCESS ── */}
      <section className="py-10 bg-white border-b border-neutral-100">
        <div className="page-container">
          <div className="text-center mb-8">
            <h2 className="section-title mb-1">{t("home.quick_access.title")}</h2>
            <p className="text-neutral-500 text-sm">{t("home.quick_access.subtitle")}</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickAccess.map((item, i) => {
              const Icon = item.icon;
              return (
                <Link key={i} href={`/${locale}${item.href}`}
                  className="group card p-5 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-all duration-200">
                  <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 text-sm mb-1">{item.title}</p>
                    <p className="text-neutral-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="flex items-center gap-1 text-brand-700 text-xs font-semibold mt-auto">
                    {locale === "ar" ? "الوصول" : locale === "en" ? "Access" : "Accéder"}
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="text-center mb-12">
            <div className="gold-divider mx-auto mb-4" />
            <h2 className="section-title mb-3">{t("home.services.title")}</h2>
            <p className="section-subtitle mx-auto">{t("home.services.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="card p-6 text-center group">
                  <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-semibold text-neutral-900 mb-2">{s.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="section-padding bg-white">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="gold-divider mb-4" />
              <h2 className="section-title mb-2">{t("home.featured_projects.title")}</h2>
              <p className="section-subtitle">{t("home.featured_projects.subtitle")}</p>
            </div>
            <Link href={`/${locale}/projects`} className="btn-outline flex-shrink-0 text-sm">
              {t("home.featured_projects.view_all")} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((proj, i) => (
              <div key={i} className="card overflow-hidden group">
                <div className="h-44 bg-gradient-to-br from-brand-700 to-brand-900 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building className="w-16 h-16 text-white/20" />
                  </div>
                  <div className="absolute top-3 start-3">
                    <span className={`badge text-xs ${proj.status === "completed" ? "badge-green" : "badge-blue"}`}>
                      {proj.status === "completed" ? t("projects.status_completed") : t("projects.status_ongoing")}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-neutral-900 mb-1 group-hover:text-brand-700 transition-colors">
                    {t(`projects.${proj.nameKey}` as any)}
                  </h3>
                  <div className="flex items-center gap-1.5 text-neutral-500 text-sm mb-4">
                    <MapPin className="w-3.5 h-3.5" />
                    {t(`projects.${proj.locationKey}` as any)}
                  </div>
                  <div className="flex justify-between text-xs text-neutral-500 mb-1">
                    <span>{t(`projects.${proj.unitsKey}` as any)} {t("projects.units")}</span>
                    <span>{proj.progress}%</span>
                  </div>
                  <div className="w-full bg-neutral-100 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${proj.status === "completed" ? "bg-emerald-500" : "bg-brand-600"}`}
                      style={{ width: `${proj.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES BAND ── */}
      <section className="py-12 bg-brand-700">
        <div className="page-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[t("about.v1"), t("about.v2"), t("about.v3"), t("about.v4")].map((value, i) => (
              <div key={i} className="flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span className="text-white font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COVERAGE MAP ── */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="text-center mb-10">
            <div className="gold-divider mx-auto mb-4" />
            <h2 className="section-title mb-3">{t("home.coverage.title")}</h2>
            <p className="section-subtitle mx-auto">{t("home.coverage.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-neutral-200 shadow-sm bg-white h-72 relative flex items-center justify-center">
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: `linear-gradient(rgba(30,58,138,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(30,58,138,0.4) 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
              <div className="text-center relative z-10">
                <Map className="w-14 h-14 text-brand-300 mx-auto mb-3" />
                <p className="text-neutral-500 text-sm font-medium">
                  {locale === "ar" ? "دائرة أولاد جلال – ولاية أولاد جلال"
                    : locale === "en" ? "Daïra of Ouled Djellal – Wilaya of Ouled djellal"
                    : "Daïra d'Ouled Djellal – Wilaya de Ouled djellal"}
                </p>
                <p className="text-neutral-400 text-xs mt-1">
                  {locale === "ar" ? "الجزائر" : "Algeria"}
                </p>
              </div>
              {/* Decorative dots for communes */}
              <div className="absolute top-1/3 left-1/2 w-3 h-3 bg-brand-600 rounded-full border-2 border-white shadow" />
              <div className="absolute top-1/2 left-1/3 w-2.5 h-2.5 bg-brand-400 rounded-full border-2 border-white shadow" />
              <div className="absolute top-2/3 left-3/5 w-2.5 h-2.5 bg-brand-400 rounded-full border-2 border-white shadow" />
              <div className="absolute top-2/5 left-2/3 w-2.5 h-2.5 bg-brand-400 rounded-full border-2 border-white shadow" />
              <div className="absolute top-3/5 left-2/5 w-2.5 h-2.5 bg-brand-400 rounded-full border-2 border-white shadow" />
            </div>

            {/* Communes list */}
            <div>
              <div className="space-y-3">
                {communes.map((commune: string, i: number) => (
                  <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                    i === 0 ? "bg-brand-700 border-brand-600 text-white" : "bg-white border-neutral-100 hover:border-brand-200"
                  }`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold ${
                      i === 0 ? "bg-white/20 text-white" : "bg-brand-50 text-brand-700"
                    }`}>
                      {i + 1}
                    </div>
                    <div>
                      <p className={`font-semibold ${i === 0 ? "text-white" : "text-neutral-900"}`}>{commune}</p>
                      {i === 0 && (
                        <p className="text-white/70 text-xs">
                          {locale === "ar" ? "مقر الديوان" : locale === "en" ? "Office headquarters" : "Siège de l'office"}
                        </p>
                      )}
                    </div>
                    <MapPin className={`w-4 h-4 ms-auto ${i === 0 ? "text-gold-400" : "text-neutral-300"}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWS PREVIEW ── */}
      <section className="section-padding bg-white">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="gold-divider mb-4" />
              <h2 className="section-title mb-2">{t("home.news_preview.title")}</h2>
              <p className="section-subtitle">{t("home.news_preview.subtitle")}</p>
            </div>
            <Link href={`/${locale}/news`} className="btn-outline flex-shrink-0 text-sm">
              {t("home.news_preview.view_all")} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map((item, i) => (
              <div key={i} className="card p-6 group cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <span className={categoryColors[item.category]}>{categoryLabels[item.category]}</span>
                  <div className="flex items-center gap-1 text-neutral-400 text-xs">
                    <Calendar className="w-3 h-3" />
                    {t(`news.${item.dateKey}` as any)}
                  </div>
                </div>
                <h3 className="font-display font-semibold text-neutral-900 mb-2 group-hover:text-brand-700 transition-colors leading-snug">
                  {t(`news.${item.titleKey}` as any)}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed line-clamp-3">
                  {t(`news.${item.excerptKey}` as any)}
                </p>
                <div className="mt-4 flex items-center gap-1 text-brand-700 text-sm font-medium">
                  {t("news.read_more")} <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-14 hero-gradient">
        <div className="page-container text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            {locale === "ar" ? "هل تبحث عن سكن؟"
              : locale === "en" ? "Looking for housing?"
              : "Vous cherchez un logement ?"}
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            {locale === "ar"
              ? "تواصل مع فريقنا لمعرفة البرامج المتاحة والإجراءات اللازمة للتسجيل."
              : locale === "en"
              ? "Contact our team to learn about available programs and registration procedures."
              : "Contactez notre équipe pour connaître les programmes disponibles et les démarches d'inscription."}
          </p>
          <Link href={`/${locale}/contact`} className="btn-primary">
            {t("nav.contact")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

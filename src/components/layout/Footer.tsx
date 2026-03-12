import Link from "next/link";
import { useTranslations } from "next-intl";
import { Building2, MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

interface FooterProps { locale: string; }

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations();

  const mainLinks = [
    { href: "/",         label: t("nav.home") },
    { href: "/about",    label: t("nav.about") },
    { href: "/projects", label: t("nav.projects") },
    { href: "/news",     label: t("nav.news") },
    { href: "/contact",  label: t("nav.contact") },
  ];

  const serviceLinks = [
    { href: "/tenders",   label: t("nav.tenders") },
    { href: "/citizen",   label: t("nav.citizen") },
    { href: "/parc",      label: t("nav.parc") },
    { href: "/downloads", label: t("nav.downloads") },
    { href: "/faq",       label: t("nav.faq") },
  ];

  return (
    <footer className="bg-neutral-950 text-white">
      {/* Ministry bar */}
      <div className="bg-brand-900 border-b border-white/10">
        <div className="page-container py-3 flex items-center justify-center gap-2 text-xs text-white/70">
          <ExternalLink className="w-3 h-3 flex-shrink-0" />
          <span>{t("footer.ministry")}</span>
        </div>
      </div>

      <div className="page-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand — 2 cols */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-brand-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-lg leading-tight">OPGI</div>
                <div className="text-xs text-neutral-400 leading-tight">
                  {locale === "ar" ? "أولاد جلال" : "Ouled Djellal"}
                </div>
              </div>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs mb-6">{t("footer.description")}</p>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5 text-sm text-neutral-400">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-400 flex-shrink-0" />
                <span>{t("contact.address").replace("\n", ", ")}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-neutral-400">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span dir="ltr">+213 (0) 33 XX XX XX</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-neutral-400">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>contact@opgi-odjellal.dz</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-neutral-400">
                <Clock className="w-4 h-4 mt-0.5 text-brand-400 flex-shrink-0" />
                <span>{t("contact.hours").split("\n")[0]}</span>
              </div>
            </div>
          </div>

          {/* Main links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t("footer.quick_links")}</h3>
            <ul className="space-y-2.5">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${link.href}`}
                    className="text-neutral-400 hover:text-brand-400 text-sm transition-colors duration-150">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              {locale === "ar" ? "خدماتنا" : locale === "en" ? "Services" : "Services"}
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${link.href}`}
                    className="text-neutral-400 hover:text-brand-400 text-sm transition-colors duration-150">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Language</h3>
            <div className="space-y-2">
              {[
                { code: "fr", label: "Français", flag: "🇩🇿" },
                { code: "en", label: "English",  flag: "🇬🇧" },
                { code: "ar", label: "العربية",  flag: "🇩🇿" },
              ].map((lang) => (
                <Link key={lang.code} href={`/${lang.code}`}
                  className={`flex items-center gap-2 text-sm transition-colors ${
                    locale === lang.code ? "text-brand-400 font-medium" : "text-neutral-400 hover:text-brand-400"
                  }`}>
                  <span>{lang.flag}</span><span>{lang.label}</span>
                </Link>
              ))}
            </div>
            <div className="mt-8 p-4 rounded-xl bg-brand-900/50 border border-brand-800">
              <p className="text-xs text-neutral-400 leading-relaxed">
                {locale === "ar"
                  ? "للتواصل والاستفسار، تفضل بزيارة مقرنا خلال ساعات العمل الرسمية."
                  : locale === "en"
                  ? "For inquiries, visit our office during official working hours."
                  : "Pour toute demande, visitez notre siège pendant les heures ouvrables."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="page-container py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <span>© {new Date().getFullYear()} OPGI Ouled Djellal. {t("footer.rights")}</span>
          <span>
            {locale === "ar" ? "ولاية أولاد جلال، الجزائر"
              : locale === "en" ? "Wilaya of Ouled djellal, Algeria"
              : "Wilaya de Ouled djellal, Algérie"}
          </span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu, X, Globe, ChevronDown, Building2, ChevronRight } from "lucide-react";

interface NavbarProps { locale: string; }

const localeLabels: Record<string, string> = { fr: "Français", en: "English", ar: "العربية" };
const localeFlags: Record<string, string>  = { fr: "🇩🇿", en: "🇬🇧", ar: "🇩🇿" };

export default function Navbar({ locale }: NavbarProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => { setIsLangOpen(false); setIsMoreOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, "") || "/";

  const mainLinks = [
    { href: "/",         label: t("home") },
    { href: "/about",    label: t("about") },
    { href: "/projects", label: t("projects") },
    { href: "/news",     label: t("news") },
    { href: "/contact",  label: t("contact") },
  ];

  const moreLinks = [
    { href: "/tenders",   label: t("tenders") },
    { href: "/citizen",   label: t("citizen") },
    { href: "/parc",      label: t("parc") },
    { href: "/downloads", label: t("downloads") },
    { href: "/faq",       label: t("faq") },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathWithoutLocale === "/" : pathWithoutLocale.startsWith(href);

  const switchLocale = (newLocale: string) => {
    setIsLangOpen(false);
    window.location.href = `/${newLocale}${pathWithoutLocale}`;
  };

  const moreLabel = locale === "ar" ? "المزيد" : locale === "en" ? "More" : "Plus";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white shadow-md border-b border-neutral-100" : "bg-white/95 backdrop-blur-md border-b border-neutral-100"
    }`}>
      {/* Top bar */}
      <div className="bg-brand-900 text-white text-xs py-1.5">
        <div className="page-container flex items-center justify-between">
          <span className="opacity-75">
            {locale === "ar" ? "الجمهورية الجزائرية الديمقراطية الشعبية"
              : locale === "en" ? "People's Democratic Republic of Algeria"
              : "République Algérienne Démocratique et Populaire"}
          </span>
          <span className="opacity-75">
            {locale === "ar" ? "ولاية أولاد جلال" : locale === "en" ? "Wilaya of Ouled djellal" : "Wilaya de Ouled djellal"}
          </span>
        </div>
      </div>

      <nav className="page-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-10 h-10 bg-brand-700 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-brand-800 transition-colors">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-brand-900 text-base leading-tight">OPGI</div>
              <div className="text-[10px] text-neutral-500 font-medium leading-tight">
                {locale === "ar" ? "أولاد جلال" : "Ouled Djellal"}
              </div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {mainLinks.map((link) => (
              <Link key={link.href} href={`/${locale}${link.href}`}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href) ? "text-brand-700 bg-brand-50" : "text-neutral-600 hover:text-brand-700 hover:bg-neutral-50"
                }`}>{link.label}</Link>
            ))}

            {/* More dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  moreLinks.some((l) => isActive(l.href)) ? "text-brand-700 bg-brand-50" : "text-neutral-600 hover:text-brand-700 hover:bg-neutral-50"
                }`}>
                {moreLabel}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMoreOpen ? "rotate-180" : ""}`} />
              </button>
              {isMoreOpen && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-neutral-100 py-1 z-50">
                  {moreLinks.map((link) => (
                    <Link key={link.href} href={`/${locale}${link.href}`}
                      onClick={() => setIsMoreOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 text-sm hover:bg-neutral-50 transition-colors ${
                        isActive(link.href) ? "text-brand-700 font-semibold" : "text-neutral-700"
                      }`}>
                      {link.label}
                      <ChevronRight className="w-3.5 h-3.5 text-neutral-300" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-neutral-600 hover:text-brand-700 hover:bg-neutral-50 transition-colors">
                <Globe className="w-4 h-4" />
                <span>{localeFlags[locale]} {localeLabels[locale]}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isLangOpen ? "rotate-180" : ""}`} />
              </button>
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-1 w-40 bg-white rounded-xl shadow-lg border border-neutral-100 py-1 z-50">
                  {Object.entries(localeLabels).map(([code, label]) => (
                    <button key={code} onClick={() => switchLocale(code)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-neutral-50 transition-colors ${
                        code === locale ? "text-brand-700 font-semibold" : "text-neutral-700"
                      }`}>
                      <span>{localeFlags[code]}</span><span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Link href={`/${locale}/citizen`} className="btn-primary text-sm py-2">{t("citizen")}</Link>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-50">
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-neutral-100 py-3 space-y-0.5 max-h-[80vh] overflow-y-auto">
            {[...mainLinks, ...moreLinks].map((link) => (
              <Link key={link.href} href={`/${locale}${link.href}`}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href) ? "text-brand-700 bg-brand-50" : "text-neutral-700 hover:bg-neutral-50"
                }`}>{link.label}</Link>
            ))}
            <div className="pt-3 px-4 border-t border-neutral-100 mt-2">
              <p className="text-xs text-neutral-400 mb-2 font-medium">Language / Langue / اللغة</p>
              <div className="flex gap-2">
                {Object.entries(localeLabels).map(([code, label]) => (
                  <button key={code} onClick={() => switchLocale(code)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      code === locale ? "bg-brand-700 text-white border-brand-700" : "border-neutral-200 text-neutral-600 hover:border-brand-300"
                    }`}>{label}</button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

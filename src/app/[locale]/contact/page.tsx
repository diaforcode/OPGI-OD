"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle, Building2 } from "lucide-react";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const contactInfo = [
    { icon: MapPin, title: t("address_title"), content: t("address"),               color: "bg-brand-50 text-brand-700" },
    { icon: Phone,  title: t("phone_title"),   content: "+213 (0) 33 XX XX XX",     color: "bg-emerald-50 text-emerald-700" },
    { icon: Mail,   title: t("email_title"),   content: "contact@opgi-odjellal.dz", color: "bg-amber-50 text-amber-700" },
    { icon: Clock,  title: t("hours_title"),   content: t("hours"),                 color: "bg-purple-50 text-purple-700" },
  ];

  const regies = [
    { name: t("r1_name"), address: t("r1_address"), phone: t("r1_phone"), hours: t("r1_hours") },
    { name: t("r2_name"), address: t("r2_address"), phone: t("r2_phone"), hours: t("r2_hours") },
    { name: t("r3_name"), address: t("r3_address"), phone: t("r3_phone"), hours: t("r3_hours") },
  ];

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <MessageCircle className="w-4 h-4 text-gold-400" /><span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">{t("hero_title")}</h1>
            <p className="text-white/75 text-lg">{t("hero_subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Contact info + form */}
      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Info */}
            <div className="lg:col-span-2 space-y-4">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <div key={i} className="card p-5 flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl ${info.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900 text-sm mb-1">{info.title}</p>
                      <p className="text-neutral-500 text-sm whitespace-pre-line leading-relaxed">{info.content}</p>
                    </div>
                  </div>
                );
              })}

              {/* Map placeholder */}
              <div className="card overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center relative">
                  <div className="text-center text-neutral-400 relative z-10">
                    <MapPin className="w-10 h-10 mx-auto mb-2 text-brand-400" />
                    <p className="text-sm font-medium">Ouled Djellal, Ouled djellal</p>
                    <p className="text-xs">Algérie</p>
                  </div>
                  <div className="absolute inset-0 opacity-30"
                    style={{ backgroundImage: `linear-gradient(rgba(30,58,138,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(30,58,138,0.2) 1px, transparent 1px)`, backgroundSize: "30px 30px" }} />
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="card p-8">
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-6">{t("form_title")}</h2>
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-neutral-900 mb-2">{t("form_success")}</h3>
                    <p className="text-neutral-500 text-sm">Nous vous répondrons dans les plus brefs délais.</p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                      className="mt-6 btn-outline text-sm">
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("form_name")} *</label>
                        <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder={t("form_name_ph")}
                          className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("form_email")} *</label>
                        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder={t("form_email_ph")} dir="ltr"
                          className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("form_subject")} *</label>
                      <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder={t("form_subject_ph")}
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("form_message")} *</label>
                      <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={t("form_message_ph")}
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none" />
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center">
                      <Send className="w-4 h-4" /> {t("form_submit")}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-offices / Régies */}
      <section className="section-padding bg-white">
        <div className="page-container">
          <div className="mb-10">
            <div className="gold-divider mb-4" />
            <h2 className="section-title mb-2">{t("regies_title")}</h2>
            <p className="section-subtitle">{t("regies_subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regies.map((regie, i) => (
              <div key={i} className="card p-6 group hover:-translate-y-1 transition-transform duration-200">
                <div className="w-12 h-12 bg-brand-700 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-800 transition-colors">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-neutral-900 mb-4">{regie.name}</h3>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5 text-sm text-neutral-500">
                    <MapPin className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                    <span>{regie.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-neutral-500">
                    <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                    <span dir="ltr">{regie.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-neutral-500">
                    <Clock className="w-4 h-4 text-brand-400 flex-shrink-0" />
                    <span>{regie.hours}</span>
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

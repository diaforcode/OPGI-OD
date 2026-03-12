"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  FileSearch, CreditCard, AlertCircle, CheckCircle,
  Search, User, Home, Wrench, ChevronRight,
} from "lucide-react";

type Tab = "track" | "pay" | "complaint";

export default function CitizenPage() {
  const t = useTranslations("citizen");
  const [activeTab, setActiveTab] = useState<Tab>("track");

  // Track state
  const [fileNumber, setFileNumber] = useState("");
  const [trackResult, setTrackResult] = useState<null | { status: string; label: string; color: string }>(null);

  // Pay state
  const [tenantNumber, setTenantNumber] = useState("");
  const [paySubmitted, setPaySubmitted] = useState(false);

  // Complaint state
  const [complaint, setComplaint] = useState({ name: "", unit: "", type: "", description: "" });
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState("");

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate a result
    const statuses = [
      { status: "processing", label: t("status_processing"), color: "text-amber-600 bg-amber-50 border-amber-200" },
      { status: "approved",   label: t("status_approved"),   color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
      { status: "pending",    label: t("status_pending"),    color: "text-neutral-600 bg-neutral-50 border-neutral-200" },
    ];
    setTrackResult(statuses[Math.floor(Math.random() * statuses.length)]);
  };

  const handleComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    const num = "REC-" + Date.now().toString().slice(-6);
    setTrackingNumber(num);
    setComplaintSubmitted(true);
  };

  const tabs: { key: Tab; icon: typeof FileSearch; label: string }[] = [
    { key: "track",     icon: FileSearch,   label: t("track_title") },
    { key: "pay",       icon: CreditCard,   label: t("pay_title") },
    { key: "complaint", icon: AlertCircle,  label: t("complaint_title") },
  ];

  const services = [t("s1"), t("s2"), t("s3"), t("s4"), t("s5")];

  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-36 pb-16">
        <div className="page-container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <User className="w-4 h-4 text-gold-400" /><span className="text-white/90 text-sm">OPGI</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">{t("hero_title")}</h1>
            <p className="text-white/75 text-lg">{t("hero_subtitle")}</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Sidebar services */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="font-display text-xl font-bold text-neutral-900 mb-4">{t("services_title")}</h2>
              {services.map((s, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-neutral-100">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-700 text-sm">{s}</span>
                </div>
              ))}
            </div>

            {/* Main panel */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="flex gap-2 mb-6 bg-white rounded-2xl p-1.5 border border-neutral-100 shadow-sm">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        activeTab === tab.key
                          ? "bg-brand-700 text-white shadow"
                          : "text-neutral-600 hover:bg-neutral-50"
                      }`}>
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="card p-8">
                {/* ── TRACK TAB ── */}
                {activeTab === "track" && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-neutral-900 mb-2">{t("track_title")}</h2>
                    <p className="text-neutral-500 text-sm mb-6">{t("track_desc")}</p>
                    <form onSubmit={handleTrack} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("track_label")}</label>
                        <div className="flex gap-2">
                          <input type="text" value={fileNumber} onChange={(e) => setFileNumber(e.target.value)}
                            placeholder={t("track_placeholder")} required
                            className="flex-1 rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                            dir="ltr" />
                          <button type="submit" className="btn-primary px-5">
                            <Search className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </form>

                    {trackResult && (
                      <div className={`mt-6 p-5 rounded-xl border ${trackResult.color}`}>
                        <div className="flex items-center gap-3 mb-3">
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-semibold">{trackResult.label}</span>
                        </div>
                        <div className="space-y-1.5 text-sm">
                          <div className="flex justify-between">
                            <span className="opacity-70">{t("track_label")}:</span>
                            <span className="font-mono font-medium" dir="ltr">{fileNumber}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="opacity-70">Statut:</span>
                            <span className="font-medium">{trackResult.label}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ── PAY TAB ── */}
                {activeTab === "pay" && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-neutral-900 mb-2">{t("pay_title")}</h2>
                    <p className="text-neutral-500 text-sm mb-6">{t("pay_desc")}</p>
                    {paySubmitted ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="w-8 h-8 text-emerald-600" />
                        </div>
                        <p className="font-semibold text-neutral-900">Redirection en cours...</p>
                        <p className="text-neutral-500 text-sm mt-1">Vous allez être redirigé vers la plateforme de paiement sécurisée.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("pay_tenant")}</label>
                          <input type="text" value={tenantNumber} onChange={(e) => setTenantNumber(e.target.value)}
                            placeholder={t("pay_tenant_ph")}
                            className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                            dir="ltr" />
                        </div>
                        <div className="p-4 bg-brand-50 rounded-xl border border-brand-100">
                          <div className="flex items-start gap-2 text-sm text-brand-800">
                            <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>Paiement 100% sécurisé via la plateforme nationale de paiement électronique.</span>
                          </div>
                        </div>
                        <button onClick={() => tenantNumber && setPaySubmitted(true)} className="btn-primary w-full justify-center">
                          <CreditCard className="w-4 h-4" /> {t("pay_btn")}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* ── COMPLAINT TAB ── */}
                {activeTab === "complaint" && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-neutral-900 mb-2">{t("complaint_title")}</h2>
                    <p className="text-neutral-500 text-sm mb-6">{t("complaint_desc")}</p>
                    {complaintSubmitted ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="w-8 h-8 text-emerald-600" />
                        </div>
                        <p className="font-semibold text-neutral-900 mb-1">{t("complaint_success")}</p>
                        <p className="text-brand-700 font-mono font-bold text-lg" dir="ltr">{trackingNumber}</p>
                        <button onClick={() => { setComplaintSubmitted(false); setComplaint({ name: "", unit: "", type: "", description: "" }); }}
                          className="mt-6 btn-outline text-sm">
                          Nouvelle réclamation
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleComplaint} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("complaint_name")} *</label>
                            <input type="text" required value={complaint.name}
                              onChange={(e) => setComplaint({ ...complaint, name: e.target.value })}
                              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("complaint_unit")} *</label>
                            <input type="text" required value={complaint.unit} dir="ltr"
                              onChange={(e) => setComplaint({ ...complaint, unit: e.target.value })}
                              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("complaint_type")} *</label>
                          <select required value={complaint.type}
                            onChange={(e) => setComplaint({ ...complaint, type: e.target.value })}
                            className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white">
                            <option value="">—</option>
                            <option value="plumbing">{t("complaint_type_plumbing")}</option>
                            <option value="electrical">{t("complaint_type_electrical")}</option>
                            <option value="structural">{t("complaint_type_structural")}</option>
                            <option value="common">{t("complaint_type_common")}</option>
                            <option value="other">{t("complaint_type_other")}</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-1.5">{t("complaint_desc_label")} *</label>
                          <textarea required rows={4} value={complaint.description}
                            onChange={(e) => setComplaint({ ...complaint, description: e.target.value })}
                            className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none" />
                        </div>
                        <button type="submit" className="btn-primary w-full justify-center">
                          <Wrench className="w-4 h-4" /> {t("complaint_submit")}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Hammer,
  HardHat,
  Layers,
  MapPin,
  MessageSquareText,
  Navigation,
  Phone,
  Sparkles,
  Wallet,
} from "lucide-react";
import GlassTiltCard from "@/components/GlassTiltCard";
import { Footer7 } from "@/components/ui/footer-7";
import { ForgeHero } from "@/components/ui/forge-hardware-hero";
import {
  ADVANTAGES,
  FAQ_ITEMS,
  SERVICES,
  SITE_CONFIG,
  WORKFLOW_STEPS,
  getWhatsAppUrl,
  type AdvantageItem,
  type ServiceItem,
} from "@/data/sbmData";

// =============================================================================
// IKON SVG BERSIH UNTUK WHATSAPP
// =============================================================================

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

// =============================================================================
// HELPER IKON LAYANAN & KEUNGGULAN
// =============================================================================

function ServiceIcon({ type }: { type: ServiceItem["icon"] }) {
  switch (type) {
    case "design":
      return <Compass className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case "build":
      return (
        <Building2 className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
      );
    case "renovation":
      return <Hammer className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
  }
}

function AdvantageIcon({ type }: { type: AdvantageItem["icon"] }) {
  switch (type) {
    case "budget":
      return <Wallet className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case "consult":
      return (
        <MessageSquareText
          className="h-5 w-5"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      );
    case "design":
      return <Compass className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case "integrated":
      return <Layers className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case "team":
      return <HardHat className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
  }
}

// =============================================================================
// KOMPONEN UTAMA LANDING PAGE (MODERN ARCHITECTURAL GLASSMORPHISM VITRA)
// =============================================================================

export default function LandingPage() {
  // Item FAQ pertama terbuka secara default
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div id="top" className="min-h-screen bg-white text-[#111827] overflow-x-clip">
      <main>
        {/* ===================================================================
            SECTION 3: FORGE ARCHITECTURAL HERO (ADAPTASI 21ST.DEV × SBM PRD)
        =================================================================== */}
        <ForgeHero />

        {/* ===================================================================
            SECTION 4: LAYANAN UTAMA (#layanan) | SIGNATURE VITRA GLASS SECTION
        =================================================================== */}
        <section
          id="layanan"
          className="relative overflow-hidden border-t border-white/10 bg-[#0B0F19] py-20 text-white sm:py-28"
        >
          {/* Latar Belakang Foto Arsitektur Gelap/Buram */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src={SITE_CONFIG.servicesBgImage}
              alt={SITE_CONFIG.servicesBgAlt}
              loading="lazy"
              className="h-full w-full scale-105 object-cover opacity-55 blur-[3px]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/80 via-[#111827]/75 to-[#0B0F19]/90" />
            <div className="absolute inset-0 bg-architectural-grid opacity-75" />
            {/* Pendaran cahaya merah halus di belakang kartu tengah (Featured) */}
            <div className="absolute left-1/2 top-[54%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E11D2E]/25 blur-[130px] sm:h-[460px] sm:w-[460px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Header Section Vitra Glass */}
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white/95 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 text-[#E11D2E]"
                  aria-hidden="true"
                />
                <span>Our Company Service</span>
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                Layanan Utama SBM Kontraktor
              </h2>
            </div>

            {/* 3 Kartu Kaca Vitra (GlassTiltCard) */}
            <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-5">
              {SERVICES.map((service) => {
                const isFeatured = Boolean(service.featured);

                return (
                  <div
                    key={service.id}
                    className={`flex flex-col ${
                      isFeatured ? "lg:-translate-y-4" : ""
                    }`}
                  >
                    <GlassTiltCard
                      featured={isFeatured}
                      className={`h-full ${
                        isFeatured ? "p-7 sm:p-8 lg:py-9" : "p-6 sm:p-7"
                      }`}
                    >
                      {/* Baris Atas: Ikon Kaca & Badge Featured */}
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border backdrop-blur-md ${
                            isFeatured
                              ? "border-white/30 bg-[#E11D2E] text-white shadow-lg shadow-[#E11D2E]/35"
                              : "border-white/20 bg-white/10 text-white"
                          }`}
                        >
                          <ServiceIcon type={service.icon} />
                        </span>

                        {service.badgeText && (
                          <span className="inline-flex items-center rounded-full bg-[#E11D2E] px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-lg shadow-[#E11D2E]/40">
                            {service.badgeText}
                          </span>
                        )}
                      </div>

                      {/* Judul Besar Tegas (Model Custom RAB, Tanpa Harga Fiktif) */}
                      <div className="mt-6">
                        <h3 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-[2.25rem]">
                          {service.shortTitle}
                        </h3>
                        <p className="mt-2 font-heading text-base font-bold text-white/95">
                          {service.subtitle}
                        </p>
                      </div>

                      {/* Divider Kaca Halus */}
                      <div
                        className={`my-6 h-px ${
                          isFeatured ? "bg-white/25" : "bg-white/15"
                        }`}
                      />

                      {/* Glass Checkmark List (4–5 Poin Keunggulan) */}
                      <ul className="flex-1 space-y-3">
                        {service.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-snug text-gray-100"
                          >
                            <span
                              className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                isFeatured
                                  ? "border-white/35 bg-white/20 text-white"
                                  : "border-white/20 bg-white/15 text-white"
                              }`}
                            >
                              <Check
                                className="h-3 w-3"
                                strokeWidth={2.75}
                                aria-hidden="true"
                              />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassTiltCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5: KENAPA PILIH SBM? | DARK GLASS BENTO (#111827)
        =================================================================== */}
        <section className="relative overflow-hidden border-t border-white/10 bg-[#111827] py-20 text-white sm:py-24">
          {/* Ambient Red Glow Tipis di Belakang */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#E11D2E]/12 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#E11D2E]/10 blur-[110px]"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-red-300 backdrop-blur-md">
                Kenapa Harus Pilih SBM?
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Bangun Rumah Tanpa Was-Was, Aman dari Awal Hingga Serah Terima
              </h2>
            </div>

            {/* 5 Kartu Dark Glass Bento (3 di atas + 2 di bawah pada desktop) */}
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {ADVANTAGES.map((item, index) => (
                <div
                  key={item.id}
                  className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:border-[#E11D2E]/50 hover:bg-white/[0.08] sm:p-7 ${
                    index < 3
                      ? "lg:col-span-2"
                      : index === 4
                        ? "sm:col-span-2 lg:col-span-3"
                        : "lg:col-span-3"
                  }`}
                >
                  {/* Specular top rim tipis */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />

                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#E11D2E]/90 text-white shadow-md shadow-[#E11D2E]/25">
                      <AdvantageIcon type={item.icon} />
                    </span>
                    <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-gray-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 7: ALUR KERJA (#alur-kerja)
        =================================================================== */}
        <section
          id="alur-kerja"
          className="border-y border-gray-100 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                4 Langkah Jelas dari Konsultasi Hingga Terima Kunci
              </h2>
            </div>

            <ol className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Garis Penghubung Halus Desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-14 right-14 top-11 hidden h-px border-t border-dashed border-gray-300 lg:block"
              />

              {WORKFLOW_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="relative flex flex-col rounded-3xl border border-gray-200/80 bg-[#F9FAFB] p-6 transition-all duration-200 hover:border-[#E11D2E]/35 hover:bg-white hover:shadow-lg sm:p-7"
                >
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E11D2E] font-heading text-base font-extrabold text-white shadow-md shadow-[#E11D2E]/25">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg font-bold text-[#111827]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===================================================================
            SECTION 8: FAQ (#faq)
        =================================================================== */}
        <section id="faq" className="bg-[#F9FAFB] py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>

            {/* Accordion Interaktif */}
            <div className="mt-10 space-y-3.5">
              {FAQ_ITEMS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                      isOpen
                        ? "border-[#E11D2E]/35 shadow-md shadow-[#111827]/5"
                        : "border-gray-200/80 hover:border-gray-300"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqIndex(isOpen ? null : index)
                        }
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        id={`faq-trigger-${index}`}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5"
                      >
                        <span className="flex items-baseline gap-3">
                          <span
                            className={`font-heading text-xs font-extrabold tracking-widest ${
                              isOpen ? "text-[#E11D2E]" : "text-[#6B7280]"
                            }`}
                          >
                            0{index + 1}
                          </span>
                          <span className="font-heading text-base font-bold text-[#111827] sm:text-[17px]">
                            {faq.question}
                          </span>
                        </span>

                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                            isOpen
                              ? "bg-[#E11D2E] text-white"
                              : "bg-[#F9FAFB] text-[#4B5563] border border-gray-200"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        className="border-t border-gray-100 px-5 pb-5 pt-3.5 text-[15px] leading-relaxed text-[#4B5563] sm:px-6"
                      >
                        <p className="pl-7">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Banner CTA Gelap Bergaya Glass di Bawah Accordion */}
            <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/15 bg-[#0B0F19] p-6 text-white shadow-2xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#E11D2E]/25 blur-[80px]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />

              <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-red-300 backdrop-blur-md">
                    Tanya Langsung Mimin SBM
                  </span>
                  <h3 className="mt-2.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                    Masih ada pertanyaan lain soal rumah impian Anda?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                    Kirim ukuran lahan atau kisaran budget Anda
                    <br />
                    Konsultasi awal 100% gratis dan tanpa komitmen
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    "Halo SBM Kontraktor, saya ingin konsultasi terkait rencana bangun/renovasi rumah di Malang Raya."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[52px] shrink-0 items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-2 text-sm font-bold text-[#111827] shadow-lg transition-colors duration-200 hover:bg-gray-100"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366]" />
                  <span>Hubungi Kontak</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E11D2E] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 9A: LOKASI KANTOR & GOOGLE MAPS (#lokasi)
        =================================================================== */}
        <section
          id="lokasi"
          className="border-t border-gray-100 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                Kunjungi Kantor SBM Kontraktor di Kota Malang
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
              {/* Kartu Informasi Kantor */}
              <div className="flex flex-col justify-between rounded-3xl border border-gray-200/90 bg-[#F9FAFB] p-6 shadow-xs sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1 pl-1.5 pr-3.5 text-xs font-bold text-[#111827]">
                    <span className="inline-flex h-5 w-5 shrink-0 overflow-hidden rounded-full bg-[#E11D2E]">
                      <img
                        src={SITE_CONFIG.logoPath}
                        alt={`Logo ${SITE_CONFIG.brandName}`}
                        loading="lazy"
                        className="h-full w-full scale-[1.32] object-cover"
                      />
                    </span>
                    <span>{SITE_CONFIG.legalName}</span>
                  </span>

                  <dl className="mt-6 space-y-5">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-[#E11D2E] shadow-2xs">
                        <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                          Alamat Kantor
                        </dt>
                        <dd className="mt-1 text-sm font-semibold leading-relaxed text-[#111827]">
                          {SITE_CONFIG.officeAddress}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-[#E11D2E] shadow-2xs">
                        <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                          Jam Operasional
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-[#111827]">
                          {SITE_CONFIG.operationalHours}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-[#E11D2E] shadow-2xs">
                        <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                          WhatsApp Resmi
                        </dt>
                        <dd className="mt-1">
                          <a
                            href={getWhatsAppUrl(
                              "Halo Mimin SBM Kontraktor, saya ingin membuat janji kunjungan ke kantor di Jalan Jombang 1/63, Klojen, Malang."
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-[#111827] underline decoration-[#E11D2E]/50 underline-offset-4 transition-colors hover:text-[#E11D2E]"
                          >
                            {SITE_CONFIG.whatsappDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>

                  {/* Tombol Kapsul Rute Google Maps */}
                  <div className="mt-7">
                    <a
                      href={SITE_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[52px] w-full items-center justify-between rounded-full bg-[#E11D2E] py-1.5 pl-6 pr-2 text-sm font-semibold text-white shadow-md shadow-[#E11D2E]/25 transition-colors duration-200 hover:bg-[#DC2626]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Navigation
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Buka Rute di Google Maps</span>
                      </span>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#E11D2E] transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Embed Iframe Google Maps rounded-3xl */}
              <div className="overflow-hidden rounded-3xl border border-gray-200/90 bg-[#F9FAFB] shadow-xs lg:col-span-7">
                <iframe
                  title={`Peta Lokasi ${SITE_CONFIG.brandName}, ${SITE_CONFIG.officeAddress}`}
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full min-h-[360px] w-full border-0 lg:min-h-[500px]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          SECTION 9B: FOOTER7 (ADAPTASI 21ST.DEV, TEMA GELAP SBM #0B0F19)
      ===================================================================== */}
      <Footer7 />
    </div>
  );
}

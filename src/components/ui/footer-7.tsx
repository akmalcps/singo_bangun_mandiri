"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaThreads,
  FaWhatsapp,
} from "react-icons/fa6";
import {
  NAV_ITEMS,
  SERVICES,
  SITE_CONFIG,
  getWhatsAppUrl,
} from "@/data/sbmData";

export interface Footer7Link {
  name: string;
  href: string;
  external?: boolean;
}

export interface Footer7Section {
  title: string;
  links: Footer7Link[];
}

export interface Footer7SocialLink {
  icon: React.ReactElement;
  href: string;
  label: string;
}

export interface Footer7Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
    subtitle?: string;
    fallbackShortName?: string;
  };
  sections?: Footer7Section[];
  socialLinks?: Footer7SocialLink[];
  copyright?: string;
}

const defaultSections: Footer7Section[] = [
  {
    title: "Layanan",
    links: [
      ...SERVICES.map((service) => ({
        name: service.subtitle,
        href: getWhatsAppUrl(service.whatsappMessage),
        external: true,
      })),
      {
        name: "Jadwalkan Survey Gratis",
        href: getWhatsAppUrl(
          "Halo Mimin SBM Kontraktor, saya ingin menjadwalkan *Survey Lokasi Gratis* di area Malang Raya."
        ),
        external: true,
      },
    ],
  },
  {
    title: "Navigasi",
    links: NAV_ITEMS.map((item) => ({
      name: item.label,
      href: item.href,
      external: false,
    })),
  },
  {
    title: "Kontak & Kantor",
    links: [
      {
        name: "Jl. Jombang 1/63, Klojen, Malang",
        href: SITE_CONFIG.googleMapsUrl,
        external: true,
      },
      {
        name: `WhatsApp: ${SITE_CONFIG.whatsappDisplay}`,
        href: getWhatsAppUrl(),
        external: true,
      },
      {
        name: SITE_CONFIG.operationalHours,
        href: "#lokasi",
        external: false,
      },
      {
        name: "Area Malang Raya & Kota Batu",
        href: "#lokasi",
        external: false,
      },
    ],
  },
];

const defaultSocialLinks: Footer7SocialLink[] = [
  {
    icon: <FaInstagram className="size-5" aria-hidden="true" />,
    href: SITE_CONFIG.socials.instagram.url,
    label: `Instagram ${SITE_CONFIG.socials.instagram.handle}`,
  },
  {
    icon: <FaFacebook className="size-5" aria-hidden="true" />,
    href: SITE_CONFIG.socials.facebook.url,
    label: `Facebook ${SITE_CONFIG.socials.facebook.handle}`,
  },
  {
    icon: <FaThreads className="size-5" aria-hidden="true" />,
    href: SITE_CONFIG.socials.threads.url,
    label: `Threads ${SITE_CONFIG.socials.threads.handle}`,
  },
  {
    icon: <FaWhatsapp className="size-5" aria-hidden="true" />,
    href: getWhatsAppUrl(),
    label: `WhatsApp ${SITE_CONFIG.brandName}`,
  },
];

export const Footer7 = ({
  logo = {
    url: "#top",
    src: SITE_CONFIG.logoPath,
    alt: `Logo ${SITE_CONFIG.brandName}`,
    title: SITE_CONFIG.brandName,
    subtitle: SITE_CONFIG.legalName,
    fallbackShortName: SITE_CONFIG.shortName,
  },
  sections = defaultSections,
  socialLinks = defaultSocialLinks,
  copyright = `© ${SITE_CONFIG.copyrightYear} ${SITE_CONFIG.legalName} (${SITE_CONFIG.brandName}). Hak cipta dilindungi.`,
}: Footer7Props) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      const timer = window.setTimeout(() => setLogoFailed(true), 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  return (
    <footer className="border-t border-white/10 bg-[#0B0F19] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="flex w-full flex-col justify-between gap-12 lg:flex-row lg:items-start lg:text-left">
          {/* Kolom Kiri: Logo & Media Sosial */}
          <div className="flex w-full flex-col justify-between gap-6 lg:max-w-sm lg:items-start">
            <a
              href={logo.url}
              className="inline-flex w-fit items-center gap-3 rounded-xl transition-opacity hover:opacity-90"
              aria-label={`${logo.title}, kembali ke atas`}
            >
              {!logoFailed ? (
                <span className="inline-flex h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#E11D2E] shadow-sm shadow-[#E11D2E]/35">
                  <img
                    ref={imgRef}
                    src={logo.src}
                    alt={logo.alt}
                    title={logo.title}
                    loading="lazy"
                    onError={() => setLogoFailed(true)}
                    className="h-full w-full scale-[1.28] object-cover"
                  />
                </span>
              ) : (
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E11D2E] font-heading text-sm font-extrabold tracking-tight text-white shadow-sm shadow-[#E11D2E]/30"
                  aria-hidden="true"
                >
                  {logo.fallbackShortName || "SBM"}
                </span>
              )}

              <span className="flex flex-col leading-tight">
                <span className="font-heading text-lg font-extrabold tracking-tight text-white">
                  {logo.title}
                </span>
                {logo.subtitle && (
                  <span className="text-xs font-medium text-gray-400">
                    {logo.subtitle}
                  </span>
                )}
              </span>
            </a>

            <ul className="flex items-center gap-5 text-gray-400">
              {socialLinks.map((social, idx) => (
                <li key={idx}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition-colors duration-200 hover:bg-white/10 hover:text-[#E11D2E]"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom Kanan: 3 Grup Tautan ala Footer7 */}
          <div className="grid w-full gap-8 sm:grid-cols-3 lg:max-w-2xl lg:gap-12">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-heading text-sm font-bold tracking-wide text-white">
                  {section.title}
                </h3>
                <ul className="space-y-3 text-sm text-gray-400">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx} className="font-medium">
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="transition-colors duration-200 hover:text-white"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Bawah: Copyright */}
        <div className="mt-14 border-t border-white/10 pt-8 text-xs font-medium text-gray-400">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
};

import { Instagram, Mail } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studioData';

export function Footer() {
  const hasEmail = Boolean(STUDIO_CONFIG.email.trim());
  const hasInstagram = Boolean(STUDIO_CONFIG.instagramUrl.trim());

  return (
    <footer className="border-t border-[#D6B46A]/20 bg-[#0B0B0B] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <img
                src={STUDIO_CONFIG.logoPath}
                alt="NOOR EDITS logo"
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full object-cover border border-[#D6B46A]/45"
              />
              <span className="font-serif-display text-2xl font-semibold tracking-[0.14em] text-[#F5F0E6]">
                {STUDIO_CONFIG.brandName}
              </span>
            </a>

            <p className="mt-5 font-serif-display italic text-[20px] text-[#E7CE93]">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="mt-2 text-[13px] tracking-[0.14em] text-[#A7A29A]">
              Creative Ad Studio <span className="mx-2 text-[#D6B46A]/50">|</span> Pakistan
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <div className="text-[12px] tracking-[0.18em] text-[#D6B46A]">Navigation</div>
            <ul className="mt-4 grid grid-cols-2 gap-y-3 gap-x-6 text-[14px] text-[#A7A29A]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F5F0E6] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3">
            <div className="text-[12px] tracking-[0.18em] text-[#D6B46A]">Connect</div>
            <div className="mt-4 flex flex-col gap-3 text-[14px]">
              {hasEmail ? (
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 text-[#A7A29A] hover:text-[#D6B46A] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D6B46A]" />
                  <span className="truncate">{STUDIO_CONFIG.email}</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 text-[#A7A29A] hover:text-[#F5F0E6] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D6B46A]/70" />
                  <span>Email (via Contact)</span>
                </a>
              )}

              {hasInstagram ? (
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#A7A29A] hover:text-[#D6B46A] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#D6B46A]" />
                  <span>Instagram</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2.5 text-[#A7A29A]/70">
                  <Instagram className="h-4 w-4 text-[#D6B46A]/50" />
                  <span>Instagram (Pending Link)</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F5F0E6]/10 pt-8 text-[13px] text-[#A7A29A] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NOOR EDITS. All rights reserved.</p>
          <p className="text-[12px] text-[#A7A29A]/75">
            Portfolio features independent spec advertisements and concept campaigns.
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studioData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0B]/92 backdrop-blur-md border-b border-[#D6B46A]/20'
            : 'bg-gradient-to-b from-[#0B0B0B]/90 via-[#0B0B0B]/40 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Brand mark + single-line wordmark */}
          <a
            href="#home"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] rounded-sm"
            aria-label="NOOR EDITS Home"
          >
            <img
              src={STUDIO_CONFIG.logoPath}
              alt="NOOR EDITS logo"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full object-cover border border-[#D6B46A]/45 shrink-0"
            />
            <span className="font-serif-display text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F5F0E6]">
              {STUDIO_CONFIG.brandName}
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[13px] tracking-[0.06em] text-[#F5F0E6]/80 hover:text-[#D6B46A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] rounded-sm"
              >
                {link.label}
                <span className="absolute left-0 right-0 bottom-0 h-px scale-x-0 bg-[#D6B46A] transition-transform duration-200 origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA + Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center bg-gold-gradient px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#0B0B0B] transition-all duration-200 hover:shadow-[0_0_24px_rgba(214,180,106,0.28)] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
            >
              Let&apos;s Work Together
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#D6B46A]/30 text-[#F5F0E6] hover:border-[#D6B46A] hover:text-[#D6B46A] transition-colors rounded-sm"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#0B0B0B]/80 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute top-18 left-0 right-0 bg-[#121211] border-b border-[#D6B46A]/25 px-6 py-8 transition-transform duration-300 ${
            menuOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <ul className="flex flex-col divide-y divide-[#F5F0E6]/10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[48px] items-center justify-between font-serif-display text-2xl tracking-[0.04em] text-[#F5F0E6] hover:text-[#D6B46A] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#D6B46A]/60" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="flex w-full min-h-[48px] items-center justify-center bg-gold-gradient px-6 py-3 text-sm font-semibold tracking-[0.08em] text-[#0B0B0B] rounded-sm"
            >
              Let&apos;s Work Together
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

import { ArrowDownRight, Play } from 'lucide-react';
import { PROJECTS, PortfolioProject, STUDIO_CONFIG } from '../data/studioData';

interface HeroProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const featured = PROJECTS.find((p) => p.id === 'aurelle') ?? PROJECTS[0];
  const secondaryLeft = PROJECTS.find((p) => p.id === 'forma-atelier') ?? PROJECTS[3];
  const secondaryRight = PROJECTS.find((p) => p.id === 'crumbs-the-bakers') ?? PROJECTS[0];

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#0B0B0B] pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle atmospheric cinematic lighting & gold radial accents */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 74% 42%, rgba(214, 180, 106, 0.14) 0%, rgba(23, 23, 23, 0.25) 45%, rgba(11, 11, 11, 0) 75%), radial-gradient(ellipse 50% 40% at 15% 82%, rgba(214, 180, 106, 0.08) 0%, rgba(11, 11, 11, 0) 70%)',
        }}
      />

      {/* Subtle architectural hairline grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D6B46A 1px, transparent 1px), linear-gradient(to bottom, #D6B46A 1px, transparent 1px)',
          backgroundSize: '120px 120px',
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="mb-6 flex items-center gap-3 text-[12px] tracking-[0.22em] text-[#D6B46A]">
              <span className="h-px w-8 bg-[#D6B46A]/65" aria-hidden="true" />
              <span>
                {STUDIO_CONFIG.brandName} <span className="mx-1.5 text-[#D6B46A]/50">|</span>{' '}
                {STUDIO_CONFIG.categoryLabel}
              </span>
            </div>

            <h1
              className="font-serif-display text-[clamp(2.85rem,5.4vw,5.1rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#F5F0E6]"
              style={{ textWrap: 'balance' }}
            >
              Turning Ideas Into{' '}
              <span className="italic text-gold-gradient font-normal">Visual Stories.</span>
            </h1>

            <p className="mt-7 max-w-xl text-[16px] sm:text-[17px] leading-[1.7] text-[#A7A29A]">
              We create cinematic advertising experiences that transform products into captivating
              visual stories.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex min-h-[50px] items-center gap-2.5 bg-gold-gradient px-7 py-3.5 text-[13px] font-semibold tracking-[0.08em] text-[#0B0B0B] transition-all duration-200 hover:shadow-[0_0_32px_rgba(214,180,106,0.3)] rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
              >
                <span>Explore Our Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[50px] items-center gap-2 border border-[#F5F0E6]/25 px-7 py-3.5 text-[13px] font-medium tracking-[0.08em] text-[#F5F0E6] transition-all duration-200 hover:border-[#D6B46A] hover:text-[#D6B46A] rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
              >
                Let&apos;s Collaborate
              </a>
            </div>

            {/* Quiet studio metadata strip — zero pills, pure editorial typography */}
            <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F5F0E6]/10 pt-6 text-[13px] text-[#A7A29A]">
              <span>Based in Pakistan</span>
              <span className="text-[#D6B46A]/50" aria-hidden="true">·</span>
              <span>AI-Powered Video Production</span>
              <span className="text-[#D6B46A]/50" aria-hidden="true">·</span>
              <span>Product &amp; Brand Commercials</span>
            </div>
          </div>

          {/* Right Column: Curated Real-Commercial Visual Triptych */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none">
              <div className="grid grid-cols-12 items-center gap-3 sm:gap-4">
                {/* Secondary Left Reel */}
                <button
                  type="button"
                  onClick={() => onSelectProject(secondaryLeft)}
                  className="group col-span-3 relative aspect-[9/16] overflow-hidden rounded-sm border border-[#F5F0E6]/10 bg-[#171717] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                  aria-label={`Watch ${secondaryLeft.title} commercial`}
                >
                  <img
                    src={secondaryLeft.posterSrc}
                    alt={`${secondaryLeft.title} fashion commercial frame`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-75 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-[#0B0B0B]/20" />
                  <span className="absolute bottom-2.5 left-2.5 right-2.5 truncate text-left text-[10px] tracking-[0.12em] text-[#F5F0E6]/90">
                    {secondaryLeft.title}
                  </span>
                </button>

                {/* Primary Hero Focal Commercial Frame */}
                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="group col-span-6 relative aspect-[9/16] overflow-hidden rounded-sm border border-[#D6B46A]/45 bg-[#171717] shadow-[0_30px_90px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                  aria-label={`Watch ${featured.title} commercial`}
                >
                  {featured.videoSrc ? (
                    <video
                      src={featured.videoSrc}
                      poster={featured.posterSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <img
                      src={featured.posterSrc}
                      alt={`${featured.title} commercial frame`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-[#0B0B0B]/10 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B46A]/70 bg-[#0B0B0B]/60 text-[#D6B46A] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D6B46A] group-hover:text-[#0B0B0B]">
                      <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <div className="text-[11px] tracking-[0.16em] text-[#D6B46A]">
                      {featured.number} · {featured.category}
                    </div>
                    <div className="mt-1 font-serif-display text-2xl font-medium tracking-[0.04em] text-[#F5F0E6]">
                      {featured.title}
                    </div>
                  </div>
                </button>

                {/* Secondary Right Reel */}
                <button
                  type="button"
                  onClick={() => onSelectProject(secondaryRight)}
                  className="group col-span-3 relative aspect-[9/16] overflow-hidden rounded-sm border border-[#F5F0E6]/10 bg-[#171717] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                  aria-label={`Watch ${secondaryRight.title} commercial`}
                >
                  <img
                    src={secondaryRight.posterSrc}
                    alt={`${secondaryRight.title} bakery commercial frame`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-75 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-[#0B0B0B]/20" />
                  <span className="absolute bottom-2.5 left-2.5 right-2.5 truncate text-left text-[10px] tracking-[0.12em] text-[#F5F0E6]/90">
                    {secondaryRight.title}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

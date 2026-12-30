import { BRAND_VALUES, STUDIO_CONFIG } from '../data/studioData';
import { Reveal } from './Reveal';

const MARQUEE_ITEMS = [
  'Creative Direction',
  'Cinematic Product Commercials',
  'AI-Powered Video Production',
  'Brand Storytelling',
  'Food & Beverage Ads',
  'Beauty & Skincare Visuals',
  'Fashion & Lifestyle Campaigns',
];

export function About() {
  return (
    <>
      {/* Subtle editorial marquee ribbon */}
      <div
        className="overflow-hidden border-y border-[#D6B46A]/18 bg-[#121211] py-3.5"
        aria-hidden="true"
      >
        <div className="animate-marquee items-center gap-8 text-[12px] tracking-[0.2em] text-[#A7A29A]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#D6B46A]/60">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section id="about" className="relative bg-[#0B0B0B] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left: Official NOOR EDITS Brand Identity Visual */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="overflow-hidden rounded-sm border border-[#D6B46A]/30 bg-[#171717] p-3">
                  <div className="aspect-square overflow-hidden rounded-sm bg-[#0B0B0B]">
                    <img
                      src={`${import.meta.env.BASE_URL}${STUDIO_CONFIG.logoPath.replace(/^\/+/, '')}`}
                      alt="NOOR EDITS Creative Ad Studio monogram and brand emblem"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-[12px] tracking-[0.12em] text-[#A7A29A]">
                  <span>{STUDIO_CONFIG.brandName}</span>
                  <span>Pakistan</span>
                </div>
              </div>
            </Reveal>

            {/* Right: Studio Narrative & Brand Values */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="mb-4 text-[12px] tracking-[0.2em] text-[#D6B46A]">
                  About the Studio
                </div>
                <h2
                  className="font-serif-display text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[#F5F0E6]"
                  style={{ textWrap: 'balance' }}
                >
                  Creativity Meets Visual Storytelling.
                </h2>

                <div className="mt-8 space-y-5 text-[16px] leading-[1.78] text-[#A7A29A] max-w-[64ch]">
                  <p>
                    <strong className="font-medium text-[#F5F0E6]">NOOR EDITS</strong> is an
                    emerging creative advertising studio focused on producing visually compelling
                    product advertisements and cinematic brand content.
                  </p>
                  <p>
                    We combine creative concepts, thoughtful storytelling and AI-powered visual
                    production to help businesses present their products in memorable ways.
                  </p>
                  <p className="text-[#F5F0E6]/90">
                    Our goal is simple: turn ordinary product moments into extraordinary visual
                    experiences.
                  </p>
                </div>
              </Reveal>

              {/* Three Brand Values */}
              <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#F5F0E6]/12 pt-10 sm:grid-cols-3">
                {BRAND_VALUES.map((value, idx) => (
                  <Reveal key={value.index} delayMs={idx * 90}>
                    <div className="text-[12px] font-medium tabular-nums tracking-[0.18em] text-[#D6B46A]">
                      {value.index}
                    </div>
                    <h3 className="mt-2.5 font-serif-display text-[22px] font-medium leading-snug text-[#F5F0E6]">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#A7A29A]">
                      {value.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

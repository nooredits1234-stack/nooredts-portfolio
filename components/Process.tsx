import { PROCESS_STEPS } from '../data/studioData';
import { Reveal } from './Reveal';

export function Process() {
  return (
    <section
      id="process"
      className="relative border-t border-[#F5F0E6]/8 bg-[#111110] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <div className="mb-4 text-[12px] tracking-[0.2em] text-[#D6B46A]">
            Our Process
          </div>
          <h2
            className="font-serif-display text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[#F5F0E6]"
            style={{ textWrap: 'balance' }}
          >
            From Concept to Commercial.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#A7A29A]">
            A structured five-step workflow that keeps creative direction clear and product
            consistency intact from first brief to final delivery.
          </p>
        </Reveal>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative mt-16">
          {/* Desktop horizontal connecting hairline */}
          <div
            className="hidden lg:block absolute top-[23px] left-0 right-0 h-px bg-gradient-to-r from-[#D6B46A]/60 via-[#D6B46A]/25 to-[#D6B46A]/10"
            aria-hidden="true"
          />

          {/* Mobile vertical connecting hairline */}
          <div
            className="lg:hidden absolute top-2 bottom-2 left-[23px] w-px bg-gradient-to-b from-[#D6B46A]/60 via-[#D6B46A]/25 to-[#D6B46A]/10"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-7">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 80}>
                <li className="relative flex gap-6 lg:flex-col lg:gap-7">
                  {/* Step Number Node */}
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D6B46A]/55 bg-[#111110] font-serif-display text-lg font-semibold tabular-nums text-[#D6B46A]">
                    {step.number}
                  </div>

                  {/* Step Content */}
                  <div className="pt-1 lg:pt-0">
                    <h3 className="font-serif-display text-[23px] font-medium leading-snug text-[#F5F0E6]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#A7A29A]">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

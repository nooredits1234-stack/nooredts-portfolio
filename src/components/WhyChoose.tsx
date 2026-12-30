import { WHY_CHOOSE_ITEMS } from '../data/studioData';
import { Reveal } from './Reveal';

export function WhyChoose() {
  return (
    <section className="relative border-t border-[#F5F0E6]/8 bg-[#0B0B0B] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 text-[12px] tracking-[0.2em] text-[#D6B46A]">
              Why Choose NOOR EDITS
            </div>
            <h2
              className="font-serif-display text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[#F5F0E6]"
              style={{ textWrap: 'balance' }}
            >
              Small Details. Powerful Visual Stories.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.7] text-[#A7A29A]">
            Focused on craft, clarity, and commercial presentation—without unnecessary agency noise.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 border-t border-l border-[#F5F0E6]/10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <Reveal
              key={item.index}
              delayMs={(idx % 3) * 60}
              className="border-r border-b border-[#F5F0E6]/10 bg-[#0B0B0B] p-8 sm:p-10 transition-colors duration-300 hover:bg-[#141413]"
            >
              <div className="text-[12px] tabular-nums tracking-[0.18em] text-[#D6B46A]">
                {item.index}
              </div>
              <h3 className="mt-4 font-serif-display text-[25px] font-medium leading-snug text-[#F5F0E6]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.68] text-[#A7A29A]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

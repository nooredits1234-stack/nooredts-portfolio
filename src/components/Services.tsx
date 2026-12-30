import { SERVICES } from '../data/studioData';
import { Reveal } from './Reveal';

export function Services() {
  return (
    <section
      id="services"
      className="relative border-t border-[#F5F0E6]/8 bg-[#111110] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 text-[12px] tracking-[0.2em] text-[#D6B46A]">
              Capabilities
            </div>
            <h2
              className="font-serif-display text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[#F5F0E6]"
              style={{ textWrap: 'balance' }}
            >
              Advertising Built to Be Remembered.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.7] text-[#A7A29A]">
            Thoughtful creative direction and modern AI-assisted production designed for Pakistani
            businesses ready to elevate their visual presence.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delayMs={(idx % 3) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#F5F0E6]/10 bg-[#171717] transition-all duration-300 hover:border-[#D6B46A]/45">
                {/* Media Frame */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0E0E0D]">
                  {service.isInsetMedia ? (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(214,180,106,0.12)_0%,#0E0E0D_75%)] p-5">
                      <div className="relative h-full aspect-[9/16] overflow-hidden rounded-sm border border-[#D6B46A]/35 shadow-2xl">
                        <img
                          src={`${import.meta.env.BASE_URL}${service.image.replace(/^\/+/, '')}`}
                          alt={service.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {service.note && (
                        <span className="absolute bottom-3 left-4 text-[11px] tracking-[0.12em] text-[#A7A29A]">
                          {service.note}
                        </span>
                      )}
                    </div>
                  ) : (
                    <>
                      <img
                        src={`${import.meta.env.BASE_URL}${service.image.replace(/^\/+/, '')}`}
                        alt={service.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/15 to-transparent" />
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-[12px] tabular-nums tracking-[0.18em] text-[#D6B46A]">
                    <span>{service.index}</span>
                    <span
                      className="h-px w-10 bg-[#D6B46A]/30 transition-all duration-300 group-hover:w-16 group-hover:bg-[#D6B46A]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-serif-display text-[25px] font-medium leading-snug text-[#F5F0E6] transition-colors group-hover:text-[#E7CE93]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#A7A29A]">
                    {service.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

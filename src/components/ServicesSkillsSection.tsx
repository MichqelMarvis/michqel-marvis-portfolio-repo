import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, SERVICES, SKILL_GROUPS } from '../data/studio';

export default function ServicesSkillsSection() {
  return (
    <section
      id="services"
      className="bg-[#0B0D0C] text-[#F2EFE8] py-20 lg:py-28 border-b border-[#F2EFE8]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Services */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F2EFE8]/10">
          <div className="max-w-[60ch]">
            <p className="text-[13px] font-medium text-[#84C09C] mb-3">
              Services
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,3.4vw,3.1rem)] text-[#F2EFE8]">
              Practical engineering and dependable operational support.
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-[#9EA59F] max-w-[40ch]">
            Available for freelance engagements, ongoing retainer support, and scoped project builds worldwide.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
          {SERVICES.map((service) => {
            const mailHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
              service.inquirySubject
            )}`;
            return (
              <div
                key={service.number}
                className="flex flex-col h-full border-t border-[#F2EFE8]/14 pt-6"
              >
                <span className="font-mono-tech text-[12px] text-[#84C09C]">
                  {service.number}.
                </span>
                <h3 className="mt-2 font-display text-[20px] font-semibold text-[#F2EFE8]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#B0B6B0] flex-1">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-[13px] text-[#9EA59F]">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="leading-snug">
                      — {cap}
                    </li>
                  ))}
                </ul>

                <a
                  href={mailHref}
                  className="mt-5 pt-3 border-t border-[#F2EFE8]/10 inline-flex items-center justify-between text-[13px] font-medium text-[#84C09C] hover:text-[#F2EFE8] transition-colors min-h-[38px]"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Skills & Tools */}
        <div
          id="skills"
          className="mt-24 pt-16 border-t border-[#F2EFE8]/12"
        >
          <div className="max-w-[58ch] mb-10">
            <p className="text-[13px] font-medium text-[#84C09C] mb-3">
              Skills &amp; Tools
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.1] text-[clamp(1.75rem,3vw,2.6rem)] text-[#F2EFE8]">
              Technologies and operational platforms supported by hands-on work.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="border-t border-[#F2EFE8]/14 pt-6"
              >
                <h3 className="font-display text-[19px] font-semibold text-[#F2EFE8]">
                  {group.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#8E958F]">
                  {group.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2.5 text-[14.5px] text-[#D8D4CB]">
                  {group.items.map((tool, i) => (
                    <span key={tool} className="inline-flex items-center gap-4">
                      <span>{tool}</span>
                      {i < group.items.length - 1 && (
                        <span aria-hidden="true" className="text-[#84C09C]/55">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

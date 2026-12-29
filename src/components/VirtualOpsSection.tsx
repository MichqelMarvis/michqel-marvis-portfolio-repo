import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Maximize2 } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { OPERATIONS_CATEGORIES } from '../data/studio';
import { ProjectScreenshot } from '../types/portfolio';

interface VirtualOpsSectionProps {
  onSelectProject: (slug: string) => void;
  onOpenLightbox: (images: ProjectScreenshot[], index: number, title: string) => void;
}

export default function VirtualOpsSection({
  onSelectProject,
  onOpenLightbox,
}: VirtualOpsSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const emailProject = getProjectBySlug('email-management')!;
  const calendarProject = getProjectBySlug('calendar-management')!;

  return (
    <section
      id="virtual-assistance"
      className="bg-[#F4F1EA] text-[#141816] py-20 lg:py-28 border-b border-[#141816]/12"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#141816]/14">
          <div className="max-w-[64ch]">
            <p className="text-[13px] font-medium text-[#1E563B] mb-3">
              Virtual Assistance &amp; Digital Operations
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,3.4vw,3.1rem)] text-[#141816]">
              Operational structure for busy founders, agencies, and remote teams.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#4C554F] max-w-[42ch]">
            A dedicated practice covering email organization, calendar workflows, scheduling hubs, administration, coordination, and documentation.
          </p>
        </div>

        {/* 8 Distinct Service Categories — clean editorial accordion grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-0 border-t border-[#141816]/12">
          {OPERATIONS_CATEGORIES.map((cat, idx) => {
            const isOpen = expandedIndex === idx;
            return (
              <div
                key={cat.number}
                className="border-b border-[#141816]/12 py-5"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="min-w-0">
                    <span className="font-mono-tech text-[12px] text-[#1E563B]">
                      {cat.number}.
                    </span>
                    <h3 className="mt-1 font-display text-[20px] font-semibold text-[#141816] group-hover:text-[#1E563B] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-[#4C554F]">
                      {cat.summary}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1E563B] shrink-0 mt-6 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-[#141816]/10 animate-fade-up">
                    <p className="text-[14.5px] leading-[1.68] text-[#2F3631]">
                      {cat.details}
                    </p>
                    <p className="mt-3 text-[12.5px] font-medium text-[#4C554F]">
                      Deliverables: {cat.deliverables.join(' · ')}
                    </p>
                    {cat.relatedProjectSlug && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(cat.relatedProjectSlug!)}
                        className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1E563B] hover:text-[#141816] cursor-pointer transition-colors"
                      >
                        <span>View matching case study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Featured Evidence Spotlight 1: Email Management (Original PDF Screenshots) */}
        <div className="mt-20 pt-14 border-t border-[#141816]/14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-mono-tech text-[#1E563B] mb-2">
                Featured Case Study · Original PDF Screenshots
              </p>
              <h3 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#141816]">
                {emailProject.title}
              </h3>
            </div>
            <div className="lg:col-span-6 flex flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-[15px] leading-[1.68] text-[#3F4741] lg:text-right max-w-[54ch]">
                Inbox organization, smart Gmail categorization, floating compose drafting, filtering rules, and before-and-after triage workflows extracted directly from the Email Management portfolio.
              </p>
              <button
                type="button"
                onClick={() => onSelectProject(emailProject.slug)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#F4F1EA] bg-[#141816] hover:bg-[#1E563B] rounded-sm transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Open Full Email Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {emailProject.screenshots.map((shot, idx) => (
              <figure
                key={shot.id}
                className="group bg-[#EBE6DB] border border-[#141816]/12 flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(emailProject.screenshots, idx, emailProject.title)
                  }
                  className="relative w-full aspect-[16/10] bg-[#FFFFFF] overflow-hidden cursor-zoom-in block"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium bg-[#141816]/88 text-[#F4F1EA] rounded-sm absolute bottom-2.5 right-2.5">
                    <Maximize2 className="w-3 h-3" />
                    View
                  </span>
                </button>
                <figcaption className="p-4 border-t border-[#141816]/10 flex-1">
                  <p className="font-display text-[15px] font-semibold text-[#141816]">
                    {shot.label}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#4C554F]">
                    {shot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Featured Evidence Spotlight 2: Calendar Management (Original PDF Screenshots) */}
        <div className="mt-20 pt-14 border-t border-[#141816]/14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-mono-tech text-[#1E563B] mb-2">
                Featured Case Study · Original PDF Screenshots
              </p>
              <h3 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#141816]">
                {calendarProject.title}
              </h3>
            </div>
            <div className="lg:col-span-6 flex flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-[15px] leading-[1.68] text-[#3F4741] lg:text-right max-w-[54ch]">
                Proton Calendar configuration, automated 15- and 30-minute notifications, GMT+1 time-zone coordination, Proton Meet invites, and a multi-tier 15/30/45-minute Calendly booking hub.
              </p>
              <button
                type="button"
                onClick={() => onSelectProject(calendarProject.slug)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#F4F1EA] bg-[#141816] hover:bg-[#1E563B] rounded-sm transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Open Full Calendar Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {calendarProject.screenshots.map((shot, idx) => (
              <figure
                key={shot.id}
                className="group bg-[#EBE6DB] border border-[#141816]/12 flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      calendarProject.screenshots,
                      idx,
                      calendarProject.title
                    )
                  }
                  className="relative w-full overflow-hidden bg-[#141319] cursor-zoom-in block"
                  style={{ aspectRatio: shot.aspectRatio }}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium bg-[#141816]/90 text-[#F4F1EA] rounded-sm absolute bottom-2.5 right-2.5">
                    <Maximize2 className="w-3 h-3" />
                    Enlarge
                  </span>
                </button>
                <figcaption className="p-4 sm:p-5 border-t border-[#141816]/10 flex-1">
                  <p className="font-display text-[15.5px] font-semibold text-[#141816]">
                    {idx + 1}. {shot.label}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#4C554F]">
                    {shot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

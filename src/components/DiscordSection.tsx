import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { ProjectScreenshot } from '../types/portfolio';

interface DiscordSectionProps {
  onSelectProject: (slug: string) => void;
  onOpenLightbox: (images: ProjectScreenshot[], index: number, title: string) => void;
}

const PILLARS = [
  {
    number: '01',
    title: 'Server Architecture & Permissions',
    body: 'Categorized channel hierarchies, role-based access control, onboarding flows, verification gates, and clear community safety guidelines built from scratch.',
  },
  {
    number: '02',
    title: 'Bot Integration & Automation',
    body: 'Configured moderation, utility, and engagement automation using tools such as MEE6, Dyno, Carl-bot, Ticket Tool, and GiveawayBot alongside custom webhooks.',
  },
  {
    number: '03',
    title: 'Moderation, Support & Events',
    body: 'Anti-raid protection, structured ticket escalation, mod-log tracking, live stream coordination, giveaways, and recurring community event workflows.',
  },
];

export default function DiscordSection({
  onSelectProject,
  onOpenLightbox,
}: DiscordSectionProps) {
  const discordProject = getProjectBySlug('discord-management')!;

  return (
    <section
      id="discord-management"
      className="bg-[#0B0D0C] text-[#F2EFE8] py-20 lg:py-28 border-b border-[#F2EFE8]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F2EFE8]/10">
          <div className="max-w-[64ch]">
            <p className="text-[13px] font-medium text-[#84C09C] mb-3">
              Discord Community &amp; Server Management
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,3.4vw,3.1rem)] text-[#F2EFE8]">
              Organized servers, automated workflows, and attentive community moderation.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(discordProject.slug)}
            className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-medium text-[#0B0D0C] bg-[#84C09C] hover:bg-[#9BD0B0] rounded-sm transition-colors cursor-pointer shrink-0 min-h-[44px]"
          >
            <span>Open Full Discord Case Study</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Original PDF Screenshots Side-by-Side */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {discordProject.screenshots.map((shot, idx) => (
            <figure
              key={shot.id}
              className="group bg-[#121614] border border-[#F2EFE8]/12 flex flex-col overflow-hidden"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    discordProject.screenshots,
                    idx,
                    discordProject.title
                  )
                }
                className="relative w-full overflow-hidden bg-[#0E1110] cursor-zoom-in block"
                style={{ aspectRatio: shot.aspectRatio }}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium bg-[#0B0D0C]/90 text-[#F2EFE8] border border-[#F2EFE8]/15 rounded-sm absolute bottom-3 right-3 group-hover:border-[#84C09C] group-hover:text-[#84C09C] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge</span>
                </span>
              </button>
              <figcaption className="p-5 border-t border-[#F2EFE8]/8 flex-1">
                <p className="font-display text-[17px] font-semibold text-[#F2EFE8]">
                  {shot.label}
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#A8AEA8]">
                  {shot.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-5 text-[12.5px] text-[#8E958F] max-w-[82ch]">
          Note: Screenshots above are preserved directly from the supplied Discord Server Management PDF to illustrate server structure, bot integrations, moderation channels, and event layouts. Placeholder member counts and template slides from the source PDF have been omitted.
        </p>

        {/* Three Pillars */}
        <div className="mt-14 pt-10 border-t border-[#F2EFE8]/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((p) => (
            <div key={p.number}>
              <span className="font-mono-tech text-[12px] text-[#84C09C]">
                {p.number}.
              </span>
              <h3 className="mt-1.5 font-display text-[19px] font-semibold text-[#F2EFE8]">
                {p.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#A8AEA8]">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

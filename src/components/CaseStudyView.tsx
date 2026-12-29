import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Mail } from 'lucide-react';
import { getAdjacentProjects } from '../data/projects';
import { PERSONAL_INFO } from '../data/studio';
import { ProjectItem, ProjectScreenshot } from '../types/portfolio';
import ProjectVisual from './ProjectVisual';

interface CaseStudyViewProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
  onOpenLightbox: (images: ProjectScreenshot[], index: number, title: string) => void;
}

export default function CaseStudyView({
  project,
  onBack,
  onSelectProject,
  onOpenLightbox,
}: CaseStudyViewProps) {
  const { prev, next } = getAdjacentProjects(project.slug);
  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `Inquiry regarding ${project.shortTitle}`
  )}`;

  return (
    <article className="bg-[#0B0D0C] text-[#F2EFE8] pt-[92px] pb-20 min-h-screen animate-fade-up">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Return Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#F2EFE8]/10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#B4BAB4] hover:text-[#84C09C] transition-colors cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <p className="text-[12.5px] font-mono-tech text-[#84C09C]">
            {project.status}
          </p>
        </div>

        {/* Title & Summary Header */}
        <header className="pt-10 pb-12 border-b border-[#F2EFE8]/10">
          <p className="text-[13px] font-medium text-[#84C09C] mb-3">
            {project.category}
          </p>
          <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,4vw,3.45rem)] text-[#F2EFE8] max-w-[22ch]">
            {project.title}
          </h1>
          <p className="mt-5 text-[17px] leading-[1.68] text-[#C2C7C2] max-w-[68ch]">
            {project.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#0B0D0C] bg-[#84C09C] hover:bg-[#9CD1B1] rounded-sm transition-colors min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              <span>{project.ctaLabel ?? 'Discuss This Project'}</span>
            </a>

            {project.externalLinks?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-[13.5px] font-medium text-[#F2EFE8] border border-[#F2EFE8]/20 hover:border-[#84C09C] hover:text-[#84C09C] rounded-sm transition-colors min-h-[44px]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ))}
          </div>
        </header>

        {/* Primary Evidence Gallery OR Architectural Visual */}
        <section className="py-12 border-b border-[#F2EFE8]/10">
          {project.screenshots.length > 0 ? (
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display text-[22px] font-semibold text-[#F2EFE8]">
                    Original Project Screenshots
                  </h2>
                  <p className="mt-1 text-[14px] text-[#9EA59F]">
                    Click any screenshot to inspect full-screen with keyboard or touch navigation.
                  </p>
                </div>
                <span className="font-mono-tech text-[12px] text-[#84C09C]">
                  {project.screenshots.length} Original {project.screenshots.length === 1 ? 'Asset' : 'Assets'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.screenshots.map((shot, idx) => (
                  <figure
                    key={shot.id}
                    className={`group bg-[#121614] border border-[#F2EFE8]/12 overflow-hidden flex flex-col ${
                      project.screenshots.length === 3 && idx === 0 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(project.screenshots, idx, project.title)}
                      className="relative w-full overflow-hidden bg-[#0D100F] cursor-zoom-in block text-left"
                      style={{ aspectRatio: shot.aspectRatio }}
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium bg-[#0B0D0C]/88 text-[#F2EFE8] border border-[#F2EFE8]/15 rounded-sm absolute bottom-3 right-3 opacity-90 group-hover:border-[#84C09C] group-hover:text-[#84C09C] transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Enlarge</span>
                      </span>
                    </button>
                    <figcaption className="p-4 sm:p-5 border-t border-[#F2EFE8]/8">
                      <p className="font-display text-[15px] font-medium text-[#F2EFE8]">
                        {idx + 1}. {shot.label}
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A8AEA8]">
                        {shot.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-[780px]">
              <ProjectVisual project={project} />
            </div>
          )}

          {project.disclosureNote && (
            <p className="mt-6 text-[13px] leading-relaxed text-[#9DA49E] border-t border-[#F2EFE8]/8 pt-4 max-w-[82ch]">
              Note: {project.disclosureNote}
            </p>
          )}
        </section>

        {/* Objective / Responsibilities / Tools Grid */}
        <section className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-[#F2EFE8]/10">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-display text-[20px] font-semibold text-[#F2EFE8] mb-3">
                Objective
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#B9BFB9]">
                {project.objective}
              </p>
            </div>

            <div>
              <h2 className="font-display text-[20px] font-semibold text-[#F2EFE8] mb-3">
                Tools &amp; Technologies
              </h2>
              <p className="text-[14.5px] leading-[1.85] text-[#D6D2C9]">
                {project.tools.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-[20px] font-semibold text-[#F2EFE8] mb-4">
              Key Responsibilities &amp; Scope
            </h2>
            <ul className="divide-y divide-[#F2EFE8]/10 border-t border-b border-[#F2EFE8]/10">
              {project.responsibilities.map((item, idx) => (
                <li
                  key={item}
                  className="py-3.5 flex items-baseline gap-4 text-[15px] leading-relaxed text-[#C9CEC9]"
                >
                  <span className="font-mono-tech text-[12px] text-[#84C09C] shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Detailed Workflow Descriptions */}
        <section className="py-12 border-b border-[#F2EFE8]/10">
          <h2 className="font-display text-[24px] font-semibold text-[#F2EFE8] mb-8">
            Detailed Walkthrough
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.detailedSections.map((sec) => (
              <div key={sec.heading} className="border-t border-[#F2EFE8]/14 pt-5">
                <h3 className="font-display text-[17.5px] font-semibold text-[#F2EFE8] leading-snug">
                  {sec.heading}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#AEB4AE]">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA Band */}
        <section className="my-12 p-7 sm:p-10 bg-[#121714] border border-[#F2EFE8]/12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-[12.5px] font-mono-tech text-[#84C09C] mb-2">
              Available for Freelance &amp; Studio Work
            </p>
            <h2 className="font-display text-[24px] sm:text-[28px] font-semibold text-[#F2EFE8]">
              Need similar work for your team or product?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#0B0D0C] bg-[#84C09C] hover:bg-[#9BD0B0] rounded-sm transition-colors min-h-[44px]"
            >
              <span>Email Michael</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={`${PERSONAL_INFO.whatsappUrl}?text=${encodeURIComponent(
                `Hi Michael, I saw your ${project.shortTitle} case study and would like to discuss a project.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#F2EFE8] border border-[#F2EFE8]/20 hover:border-[#84C09C] hover:text-[#84C09C] rounded-sm transition-colors min-h-[44px]"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="pt-8 border-t border-[#F2EFE8]/10 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {prev && (
            <button
              type="button"
              onClick={() => onSelectProject(prev.slug)}
              className="text-left group cursor-pointer p-4 border border-[#F2EFE8]/10 hover:border-[#84C09C]/60 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] font-mono-tech text-[#8E958F] group-hover:text-[#84C09C] transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous Case Study
              </span>
              <span className="block mt-1.5 font-display text-[18px] font-medium text-[#F2EFE8] group-hover:text-[#84C09C] transition-colors">
                {prev.shortTitle}
              </span>
            </button>
          )}

          {next && (
            <button
              type="button"
              onClick={() => onSelectProject(next.slug)}
              className="text-left sm:text-right group cursor-pointer p-4 border border-[#F2EFE8]/10 hover:border-[#84C09C]/60 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 sm:justify-end text-[12px] font-mono-tech text-[#8E958F] group-hover:text-[#84C09C] transition-colors">
                Next Case Study <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="block mt-1.5 font-display text-[18px] font-medium text-[#F2EFE8] group-hover:text-[#84C09C] transition-colors">
                {next.shortTitle}
              </span>
            </button>
          )}
        </nav>
      </div>
    </article>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import ProjectVisual from './ProjectVisual';

interface DevelopmentSectionProps {
  onSelectProject: (slug: string) => void;
}

export default function DevelopmentSection({ onSelectProject }: DevelopmentSectionProps) {
  const softwareProjects = PORTFOLIO_PROJECTS.filter((p) => p.domain === 'software');

  return (
    <section
      id="development"
      className="bg-[#0B0D0C] text-[#F2EFE8] py-20 lg:py-28 border-b border-[#F2EFE8]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F2EFE8]/10">
          <div className="max-w-[62ch]">
            <p className="text-[13px] font-medium text-[#84C09C] mb-3">
              Software Development &amp; AI Systems
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,3.4vw,3.1rem)] text-[#F2EFE8]">
              Engineering products across mobile, web, backends, and AI foundations.
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-[#9EA59F] max-w-[40ch]">
            Each card opens a complete case study distinguishing shipped functionality, active development, and early-stage concepts.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {softwareProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.slug)}
              className="group text-left flex flex-col h-full cursor-pointer focus-visible:outline-[#84C09C]"
            >
              <ProjectVisual project={project} />

              <div className="pt-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-3 text-[12px] text-[#9EA59F]">
                  <span className="truncate">{project.status}</span>
                  <span className="font-mono-tech text-[#84C09C] shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-[22px] font-semibold text-[#F2EFE8] group-hover:text-[#84C09C] transition-colors flex items-center justify-between gap-2">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-4.5 h-4.5 shrink-0 text-[#84C09C] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#B0B6B0] flex-1">
                  {project.summary}
                </p>

                <p className="mt-4 pt-3 border-t border-[#F2EFE8]/10 text-[12.5px] text-[#8E958F] truncate">
                  {project.tools.slice(0, 4).join(' · ')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

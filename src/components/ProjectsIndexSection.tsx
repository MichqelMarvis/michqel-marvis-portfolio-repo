import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { ProjectDomain } from '../types/portfolio';

interface ProjectsIndexSectionProps {
  onSelectProject: (slug: string) => void;
}

const FILTERS: { id: 'all' | ProjectDomain; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'software', label: 'Software & AI' },
  { id: 'operations', label: 'Virtual Operations' },
  { id: 'community', label: 'Discord Community' },
];

export default function ProjectsIndexSection({
  onSelectProject,
}: ProjectsIndexSectionProps) {
  const [filter, setFilter] = useState<'all' | ProjectDomain>('all');

  const visibleProjects =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.domain === filter);

  return (
    <section
      id="projects"
      className="bg-[#F4F1EA] text-[#141816] py-20 lg:py-28 border-b border-[#141816]/12"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#141816]/14">
          <div className="max-w-[60ch]">
            <p className="text-[13px] font-medium text-[#1E563B] mb-3">
              Complete Case Study Index
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,3.4vw,3.1rem)] text-[#141816]">
              Explore every project and documented workflow.
            </h2>
          </div>

          {/* Interactive filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E5E0D4] rounded-sm"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    active
                      ? 'bg-[#141816] text-[#F4F1EA]'
                      : 'text-[#3F4741] hover:text-[#141816]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean editorial ledger list */}
        <div className="divide-y divide-[#141816]/14 border-b border-[#141816]/14">
          {visibleProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.slug)}
              className="w-full py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline text-left group cursor-pointer hover:bg-[#EBE6DB]/70 px-2 -mx-2 transition-colors"
            >
              <span className="md:col-span-1 font-mono-tech text-[12.5px] text-[#1E563B]">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="md:col-span-4">
                <h3 className="font-display text-[21px] font-semibold text-[#141816] group-hover:text-[#1E563B] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#4C554F]">
                  {project.category}
                </p>
              </div>

              <p className="md:col-span-4 text-[14.5px] leading-relaxed text-[#3A423C]">
                {project.summary}
              </p>

              <div className="md:col-span-3 flex items-center md:justify-end gap-3 text-[12.5px]">
                <span className="text-[#4C554F]">
                  {project.screenshots.length > 0
                    ? `${project.screenshots.length} original screenshots`
                    : project.status}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#1E563B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

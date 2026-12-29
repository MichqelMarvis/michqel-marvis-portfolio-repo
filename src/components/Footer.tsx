import { PERSONAL_INFO } from '../data/studio';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export default function Footer({ onNavigateSection }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0D0C] text-[#A6ACA6] border-t border-[#F2EFE8]/10 py-12">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <p className="font-display text-[17px] font-semibold text-[#F2EFE8]">
            {PERSONAL_INFO.fullName}
          </p>
          <p className="mt-1 text-[13px] text-[#8E958F]">
            Software Engineering · Digital Operations · Virtual Assistance · Discord Management
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]"
        >
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'development', label: 'Development' },
            { id: 'virtual-assistance', label: 'Virtual Assistance' },
            { id: 'discord-management', label: 'Discord' },
            { id: 'projects', label: 'Projects' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.id)}
              className="hover:text-[#84C09C] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="text-[12.5px] text-[#8E958F] md:text-right">
          <p>© {year} {PERSONAL_INFO.fullName}</p>
          <p className="mt-0.5">{PERSONAL_INFO.location} · {PERSONAL_INFO.timezone}</p>
        </div>
      </div>
    </footer>
  );
}

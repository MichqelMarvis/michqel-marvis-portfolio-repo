import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/studio';

interface AboutSectionProps {
  onNavigateSection: (id: string) => void;
}

export default function AboutSection({ onNavigateSection }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#F4F1EA] text-[#141816] py-20 lg:py-28 border-b border-[#141816]/12"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Header */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#1E563B] mb-3">
              About Michael Prince Marvis
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,3.4vw,3.1rem)] text-[#141816]">
              Software engineering discipline meets steady operational execution.
            </h2>

            <div className="mt-8 pt-6 border-t border-[#141816]/14 space-y-4">
              <div>
                <p className="text-[12px] font-mono-tech text-[#4C554F]">Education</p>
                <p className="mt-1 font-display text-[17px] font-semibold text-[#141816]">
                  {PERSONAL_INFO.institution}
                </p>
                <p className="text-[14.5px] text-[#3E4641]">
                  Course: {PERSONAL_INFO.course}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#141816]/10">
                <div>
                  <p className="text-[12px] font-mono-tech text-[#4C554F]">Base</p>
                  <p className="mt-0.5 text-[14.5px] font-medium text-[#141816]">
                    {PERSONAL_INFO.location} ({PERSONAL_INFO.timezone})
                  </p>
                </div>
                <div>
                  <p className="text-[12px] font-mono-tech text-[#4C554F]">Focus</p>
                  <p className="mt-0.5 text-[14.5px] font-medium text-[#141816]">
                    Remote &amp; International
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7 space-y-6 text-[16px] sm:text-[17px] leading-[1.72] text-[#2F3631] max-w-[65ch]">
            <p>
              I am a software developer and digital operations specialist working across code, automation, administration, and online communities. Rather than treating engineering and business support as separate worlds, I bring structured systems thinking to both.
            </p>
            <p>
              On the technical side, I build full-stack and mobile software using Kotlin, SwiftUI, TypeScript, Node.js, Express, Firebase, and Cloud Firestore—alongside AI workflow foundations and early-stage product concepts designed around reliability and security.
            </p>
            <p>
              On the operations side, I support founders, business owners, agencies, and teams with inbox management, Proton Calendar and Calendly scheduling, client communication, project coordination across Asana and Airtable, documentation, and Discord server architecture and moderation.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#141816]/14">
              <div>
                <p className="font-mono-tech text-[12px] text-[#1E563B]">01.</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-[#141816]">
                  Product-Minded Engineering
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#4C554F]">
                  Clear architecture, secure backend workflows, and honest distinction between shipped features and work in progress.
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[12px] text-[#1E563B]">02.</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-[#141816]">
                  Calm Business Operations
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#4C554F]">
                  Organized communication pipelines and repeatable booking systems that reduce daily friction for busy leaders.
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[12px] text-[#1E563B]">03.</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-[#141816]">
                  Structured Communities
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#4C554F]">
                  Well-permissioned Discord hubs with practical bot automation, moderation protocols, and coordinated events.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigateSection('projects')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1E563B] hover:text-[#141816] transition-colors cursor-pointer"
              >
                <span>Browse all case studies</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#3E4641] hover:text-[#1E563B] transition-colors"
              >
                <span>GitHub @{PERSONAL_INFO.githubHandle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

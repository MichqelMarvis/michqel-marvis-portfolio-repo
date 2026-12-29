import { ArrowDownRight, ArrowUpRight, Move } from 'lucide-react';
import { PERSONAL_INFO } from '../data/studio';
import HeroSculpture from './three/HeroSculpture';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export default function HeroSection({ onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#0B0D0C] text-[#F2EFE8] pt-[96px] lg:pt-[112px] pb-16 lg:pb-24 overflow-hidden border-b border-[#F2EFE8]/10"
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F2EFE8 1px, transparent 1px), linear-gradient(to bottom, #F2EFE8 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Quiet radial studio glow behind 3D canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] right-[-5%] w-[640px] h-[640px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(132,192,156,0.22) 0%, rgba(11,13,12,0) 68%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[540px] lg:min-h-[600px]">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-medium tracking-[0.02em] text-[#84C09C] mb-5">
              {PERSONAL_INFO.fullName} · Software Engineering &amp; Digital Operations
            </p>

            <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.04] text-[clamp(2.35rem,4.4vw,4.1rem)] text-[#F2EFE8] max-w-[16ch]">
              Building digital products. Organizing businesses. Creating better online experiences.
            </h1>

            <p className="mt-6 text-[16px] leading-[1.68] text-[#B4BAB4] max-w-[56ch]">
              Independent digital studio practice spanning mobile and full-stack software development, AI workflow foundations, executive virtual assistance, inbox and calendar systems, and Discord community operations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateSection('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-[#0B0D0C] bg-[#84C09C] hover:bg-[#9DD1B2] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('services')}
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#F2EFE8] border border-[#F2EFE8]/22 hover:border-[#84C09C] hover:text-[#84C09C] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>View My Services</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="inline-flex items-center gap-1.5 px-2 py-3 text-[14px] font-medium text-[#D6D2C9] hover:text-[#84C09C] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Let’s Work Together</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Interactive 3D Viewport */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[560px]">
              <HeroSculpture />
            </div>

            {/* Subtle static interaction cue anchored below canvas */}
            <div className="mt-2 flex items-center justify-between text-[12px] text-[#8E958F] px-1">
              <span className="inline-flex items-center gap-1.5">
                <Move className="w-3.5 h-3.5 text-[#84C09C]" />
                Drag to rotate · Move cursor to tilt
              </span>
              <span className="font-mono-tech text-[#8E958F]">
                {PERSONAL_INFO.timezone}
              </span>
            </div>
          </div>
        </div>

        {/* Full-width 3-discipline summary strip below split */}
        <div className="mt-14 pt-8 border-t border-[#F2EFE8]/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <button
            type="button"
            onClick={() => onNavigateSection('development')}
            className="text-left group cursor-pointer"
          >
            <span className="block font-mono-tech text-[12px] text-[#84C09C] mb-2">01. Software &amp; AI</span>
            <p className="font-display text-[19px] font-medium text-[#F2EFE8] group-hover:text-[#84C09C] transition-colors">
              Full-stack apps, mobile clients, and agent systems
            </p>
            <p className="mt-1.5 text-[14px] text-[#9EA59F] leading-relaxed">
              Kotlin Android, SwiftUI iOS, Node.js, Express, Firebase, and AI workflow architecture.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('virtual-assistance')}
            className="text-left group cursor-pointer"
          >
            <span className="block font-mono-tech text-[12px] text-[#84C09C] mb-2">02. Virtual Assistance</span>
            <p className="font-display text-[19px] font-medium text-[#F2EFE8] group-hover:text-[#84C09C] transition-colors">
              Email, calendar, scheduling, and digital operations
            </p>
            <p className="mt-1.5 text-[14px] text-[#9EA59F] leading-relaxed">
              Gmail, Outlook, Proton Calendar, Calendly, Asana, and Airtable operational workflows.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('discord-management')}
            className="text-left group cursor-pointer"
          >
            <span className="block font-mono-tech text-[12px] text-[#84C09C] mb-2">03. Discord Communities</span>
            <p className="font-display text-[19px] font-medium text-[#F2EFE8] group-hover:text-[#84C09C] transition-colors">
              Server architecture, automation, and moderation
            </p>
            <p className="mt-1.5 text-[14px] text-[#9EA59F] leading-relaxed">
              Channel design, permissions, MEE6, Dyno, Carl-bot, Ticket Tool, and live events.
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}

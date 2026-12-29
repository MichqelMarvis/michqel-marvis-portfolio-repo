import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/studio';

const PROJECT_TOPICS = [
  'Software Development',
  'AI & Automation',
  'Email Management',
  'Calendar & Scheduling',
  'Discord Server Management',
  'Virtual Assistance & Operations',
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(PROJECT_TOPICS[0]);
  const [briefName, setBriefName] = useState('');
  const [briefMessage, setBriefMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const composedMailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `${selectedTopic} Inquiry${briefName ? ` from ${briefName}` : ''}`
  )}&body=${encodeURIComponent(
    briefMessage.trim()
      ? `${briefMessage.trim()}\n\n— ${briefName || 'Prospective Client'}`
      : `Hi Michael,\n\nI would like to discuss a project regarding ${selectedTopic}.\n\n— ${briefName || 'Prospective Client'}`
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#F4F1EA] text-[#141816] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#1E563B] mb-3">
              Contact &amp; Availability
            </p>
            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[clamp(2.2rem,4vw,3.5rem)] text-[#141816]">
              Let’s build something reliable together.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.68] text-[#3B433E] max-w-[54ch]">
              Currently open to freelance projects, remote digital operations support, virtual assistance retainers, software engineering engagements, and Discord server setups for clients internationally.
            </p>

            {/* Primary Direct Channels */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#F4F1EA] bg-[#141816] hover:bg-[#1E563B] transition-colors rounded-sm min-h-[44px]"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>

              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#141816] border border-[#141816]/25 hover:border-[#1E563B] hover:text-[#1E563B] transition-colors rounded-sm min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-[14px] font-medium text-[#3B433E] hover:text-[#1E563B] transition-colors min-h-[44px]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Contact Directory */}
            <dl className="mt-10 divide-y divide-[#141816]/12 border-t border-b border-[#141816]/12">
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <dt className="text-[12px] font-mono-tech text-[#4C554F]">Email</dt>
                  <dd className="mt-0.5 text-[15.5px] font-medium text-[#141816] break-all">
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-[#1E563B] transition-colors">
                      {PERSONAL_INFO.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[12.5px] font-medium text-[#141816] border border-[#141816]/20 hover:border-[#1E563B] hover:text-[#1E563B] rounded-sm cursor-pointer transition-colors shrink-0 min-h-[38px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E563B]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4">
                <dt className="text-[12px] font-mono-tech text-[#4C554F]">WhatsApp / Phone</dt>
                <dd className="mt-0.5 text-[15.5px] font-medium text-[#141816]">
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1E563B] transition-colors"
                  >
                    {PERSONAL_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-[12px] font-mono-tech text-[#4C554F]">GitHub</dt>
                <dd className="mt-0.5 text-[15.5px] font-medium text-[#141816] break-all">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1E563B] transition-colors"
                  >
                    {PERSONAL_INFO.githubUrl}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Honest Mailto Project Brief Draft Launcher */}
          <div className="lg:col-span-6 bg-[#EBE6DB] border border-[#141816]/12 p-6 sm:p-9">
            <h3 className="font-display text-[22px] font-semibold text-[#141816]">
              Draft a Project Email
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#4C554F]">
              Prepare a structured inquiry below. Clicking the button opens your default email app addressed directly to {PERSONAL_INFO.email}. No message is stored on this site.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="brief-topic"
                  className="block text-[12.5px] font-medium text-[#2F3631] mb-1.5"
                >
                  Service or Focus Area
                </label>
                <select
                  id="brief-topic"
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F4F1EA] border border-[#141816]/20 rounded-sm text-[14.5px] text-[#141816] focus:border-[#1E563B] focus:outline-none min-h-[44px]"
                >
                  {PROJECT_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-[12.5px] font-medium text-[#2F3631] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={briefName}
                  onChange={(e) => setBriefName(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-3.5 py-2.5 bg-[#F4F1EA] border border-[#141816]/20 rounded-sm text-[14.5px] text-[#141816] placeholder:text-[#737C75] focus:border-[#1E563B] focus:outline-none min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-message"
                  className="block text-[12.5px] font-medium text-[#2F3631] mb-1.5"
                >
                  Project Summary
                </label>
                <textarea
                  id="brief-message"
                  rows={4}
                  value={briefMessage}
                  onChange={(e) => setBriefMessage(e.target.value)}
                  placeholder="Share your goals, timeline, or tools involved..."
                  className="w-full px-3.5 py-2.5 bg-[#F4F1EA] border border-[#141816]/20 rounded-sm text-[14.5px] text-[#141816] placeholder:text-[#737C75] focus:border-[#1E563B] focus:outline-none resize-y"
                />
              </div>

              <a
                href={composedMailto}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#F4F1EA] bg-[#1E563B] hover:bg-[#141816] transition-colors rounded-sm min-h-[46px]"
              >
                <Mail className="w-4 h-4" />
                <span>Open in Email App</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

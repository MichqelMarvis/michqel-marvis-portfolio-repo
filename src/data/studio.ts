import { OperationsCategory, ServiceItem, SkillGroup } from '../types/portfolio';

export const PERSONAL_INFO = {
  fullName: 'Michael Prince Marvis',
  shortName: 'Michael Marvis',
  tagline: 'Software Developer · AI & Automation Builder · Digital Operations Specialist · Virtual Assistant',
  email: 'michaelmarvis690@gmail.com',
  phoneDisplay: '+234 808 686 9564',
  phoneRaw: '+2348086869564',
  whatsappUrl: 'https://wa.me/2348086869564',
  githubUrl: 'https://github.com/MichqelMarvis',
  githubHandle: 'MichqelMarvis',
  location: 'Nigeria',
  timezone: 'GMT+1 · Africa/Lagos',
  institution: 'Federal University of Technology, Minna',
  course: 'Software Engineering',
  repoName: 'MichqelMarvis/michael-prince-portfolio',
};

export const OPERATIONS_CATEGORIES: OperationsCategory[] = [
  {
    number: '01',
    title: 'Email Management',
    summary: 'Structured Gmail and Outlook inbox workflows built to protect focus and keep client threads moving.',
    details:
      'I organize cluttered inboxes using custom folder hierarchies, labels, category tabs, and automated filter rules. Daily triage flags urgent requests, separates noise, and prepares polished response drafts ready for approval or send.',
    deliverables: ['Folder & label structure', 'Automated filter rules', 'Priority triage', 'Drafted responses'],
    relatedProjectSlug: 'email-management',
  },
  {
    number: '02',
    title: 'Calendar Management',
    summary: 'Organized Proton Calendar setups with color-coded schedules, reminders, and time-zone clarity.',
    details:
      'From dedicated client calendars to standardized 30-minute meeting blocks and tiered email/push reminders, I structure calendars so stakeholders always know what is scheduled, where to join, and what to prepare.',
    deliverables: ['Dedicated calendars', '15m & 30m reminder rules', 'Time-zone alignment', 'Agenda templates'],
    relatedProjectSlug: 'calendar-management',
  },
  {
    number: '03',
    title: 'Scheduling & Booking',
    summary: 'Self-service Calendly booking hubs with 15-, 30-, and 45-minute meeting tiers and conferencing links.',
    details:
      'Replace endless email back-and-forth with clean booking pages. I configure distinct event durations, custom weekday availability windows, and instant Google Meet or Proton Meet conferencing links tailored to each call type.',
    deliverables: ['15 / 30 / 45-min tiers', 'Availability windows', 'Google & Proton Meet links', 'Booking handoff'],
    relatedProjectSlug: 'calendar-management',
  },
  {
    number: '04',
    title: 'Administrative Assistance',
    summary: 'Dependable day-to-day operational support that removes recurring administrative friction.',
    details:
      'Steady execution across inbox hygiene, schedule coordination, recurring checklists, meeting preparation, and status follow-ups—acting as an organized operational partner so founders can stay focused on core work.',
    deliverables: ['Daily operational support', 'Meeting prep & follow-up', 'Recurring task hygiene', 'Stakeholder updates'],
  },
  {
    number: '05',
    title: 'Client Communication',
    summary: 'Clear, timely, professional replies that reflect your brand voice and keep expectations aligned.',
    details:
      'Whether handling routine client inquiries, scheduling adjustments, or project check-ins, I draft and manage communication carefully so important messages never wait unanswered.',
    deliverables: ['Tone-matched drafting', 'Inquiry triage', 'Scheduling coordination', 'Follow-up tracking'],
    relatedProjectSlug: 'email-management',
  },
  {
    number: '06',
    title: 'Digital Project Coordination',
    summary: 'Translating messages, requests, and meeting notes into clear, trackable action items.',
    details:
      'Using workspace tools such as Asana and Airtable, I bridge communication and execution—capturing deliverables from email threads and reviews so tasks stay assigned, organized, and moving toward handoff.',
    deliverables: ['Asana & Airtable tracking', 'Action-item capture', 'Review milestone tracking', 'Status alignment'],
  },
  {
    number: '07',
    title: 'Online Research',
    summary: 'Structured desk research to gather tools, references, competitors, and decision-ready summaries.',
    details:
      'Concise, organized research briefs covering software options, vendor comparisons, market references, or background context—formatted cleanly so decisions take minutes rather than hours.',
    deliverables: ['Tool & vendor comparisons', 'Structured briefs', 'Source-linked notes', 'Synthesis summaries'],
  },
  {
    number: '08',
    title: 'Documentation & File Organization',
    summary: 'Clean digital workspaces, naming conventions, and repeatable SOP documentation.',
    details:
      'I bring order to shared folders, project notes, onboarding guides, and operational checklists so team members and collaborators can locate current files without hunting through threads.',
    deliverables: ['Folder taxonomies', 'Naming standards', 'Process documentation', 'Handover checklists'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Software Development',
    description:
      'Practical web, backend, and mobile software engineering across TypeScript, Node.js, Express, Kotlin, SwiftUI, and Firebase.',
    capabilities: ['Full-stack web apps & APIs', 'Kotlin Android & SwiftUI iOS', 'Firebase & Firestore setup', 'Reliability & security hardening'],
    inquirySubject: 'Software Development Inquiry',
  },
  {
    number: '02',
    title: 'AI & Workflow Automation',
    description:
      'Thoughtful AI-enabled workspace foundations, secure server-side API integrations, and repeatable operational automations.',
    capabilities: ['Provider configuration', 'Server-side API key security', 'Workflow & webhook automation', 'Structured audit & ops tooling'],
    inquirySubject: 'AI & Automation Inquiry',
  },
  {
    number: '03',
    title: 'Email Management',
    description:
      'End-to-end inbox organization, categorization, automated filtering, daily triage, and tone-matched client drafting.',
    capabilities: ['Gmail & Outlook workflows', 'Folders, labels & rules', 'Inbox cleanup & triage', 'Drafting & follow-up tracking'],
    inquirySubject: 'Email Management Inquiry',
  },
  {
    number: '04',
    title: 'Calendar Management',
    description:
      'Clean Proton Calendar and Calendly scheduling systems with reminders, time-zone control, and remote meeting links.',
    capabilities: ['Color-coded calendar systems', '15 / 30 / 45-min booking hubs', 'Google Meet & Proton Meet', 'Automated reminder sequences'],
    inquirySubject: 'Calendar Management Inquiry',
  },
  {
    number: '05',
    title: 'Discord Server Management',
    description:
      'Full server architecture, role permissions, bot automation, moderation protocols, ticket systems, and live event coordination.',
    capabilities: ['Channel & role architecture', 'MEE6, Dyno, Carl-bot, Ticket Tool', 'Anti-raid & moderation flows', 'Live events & giveaways'],
    inquirySubject: 'Discord Server Management Inquiry',
  },
  {
    number: '06',
    title: 'Digital Operations',
    description:
      'Cohesive back-office workflows that connect email, scheduling, task boards, and documentation into one calm system.',
    capabilities: ['Asana & Airtable coordination', 'Process documentation & SOPs', 'Cross-time-zone handoffs', 'File & workspace organization'],
    inquirySubject: 'Digital Operations Inquiry',
  },
  {
    number: '07',
    title: 'Virtual Assistance',
    description:
      'Versatile executive and operational assistance covering client communication, research, scheduling, and daily admin.',
    capabilities: ['Executive admin support', 'Client inquiry handling', 'Structured online research', 'Recurring operational tasks'],
    inquirySubject: 'Virtual Assistance Inquiry',
  },
  {
    number: '08',
    title: 'Technical Project Support',
    description:
      'Bridging technical teams and day-to-day operations through bug documentation, GitHub coordination, QA walkthroughs, and testing.',
    capabilities: ['Issue tracking & QA checks', 'Documentation & release notes', 'Deployment readiness checks', 'Technical-to-business clarity'],
    inquirySubject: 'Technical Project Support Inquiry',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Software Engineering',
    subtitle: 'Mobile, Web, Backend & Cloud',
    items: [
      'Kotlin',
      'Swift',
      'SwiftUI',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Express',
      'Firebase',
      'Cloud Firestore',
      'REST APIs',
      'Git',
      'GitHub',
      'Railway',
      'Godot',
    ],
  },
  {
    title: 'Digital Operations & Scheduling',
    subtitle: 'Communication, Planning & Workspaces',
    items: [
      'Proton Calendar',
      'Calendly',
      'Google Meet',
      'Proton Meet',
      'Gmail',
      'Outlook',
      'Asana',
      'Airtable',
    ],
  },
  {
    title: 'Community & Automation',
    subtitle: 'Discord Systems & Moderation Tools',
    items: [
      'Discord Server Setup',
      'Role & Permission Design',
      'MEE6',
      'Dyno',
      'Carl-bot',
      'Ticket Tool',
      'GiveawayBot',
      'Webhooks',
    ],
  },
];

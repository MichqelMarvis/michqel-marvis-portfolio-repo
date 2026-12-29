import { ProjectItem } from '../types/portfolio';

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'email-management',
    slug: 'email-management',
    title: 'Email Management & Inbox Architecture',
    shortTitle: 'Email Management',
    category: 'Virtual Assistance · Digital Operations',
    domain: 'operations',
    status: 'Active Service & Case Study',
    summary:
      'Structured Gmail and Outlook inbox organization, smart categorization, triage rules, professional drafting, and client communication workflows designed to keep decision-makers focused.',
    overview:
      'Busy founders, executives, and growing teams lose critical momentum when client requests, receipts, notifications, and urgent threads collapse into a single cluttered inbox. This case study documents my systematic approach to inbox organization, email triage, response drafting, and ongoing communication tracking.',
    objective:
      'Transform chaotic, high-volume inboxes into calm, structured communication systems where urgent decisions stand out, routine inquiries are handled promptly, and important client messages never slip through the cracks.',
    responsibilities: [
      'Inbox organization and folder/label architecture in Gmail and Outlook',
      'Smart tab categorization (Primary, Promotions, Social) and automated filter rules',
      'Daily email triage to separate urgent client requests from routine noise',
      'Professional reply drafting aligned with the sender’s brand voice and tone',
      'Follow-up tracking and translating email action items into Asana and Airtable tasks',
      'Maintaining clean inbox hygiene through systematic archiving and cleanup passes',
    ],
    tools: ['Gmail', 'Outlook', 'Asana', 'Airtable', 'Inbox Filters & Rules', 'Draft Templates'],
    detailedSections: [
      {
        heading: '01. Inbox Organization & Structural Cleanup',
        body: 'I start by auditing incoming message patterns and setting up clear folder hierarchies, custom labels, smart tabs, and automated routing rules. By automatically sorting newsletters, receipts, platform notifications, and social alerts away from primary client threads, the inbox stops functioning as an undifferentiated backlog.',
      },
      {
        heading: '02. Email Triage & Professional Response Management',
        body: 'Incoming messages are prioritized by urgency and impact. Routine inquiries are answered promptly or staged as clean, reviewed drafts inside the compose workflow so stakeholders only need to review and approve high-priority communication.',
      },
      {
        heading: '03. Workflow Continuity & Follow-Up Tracking',
        body: 'Email should not become an unmanaged task list. Actionable requests, client deliverables, and scheduled commitments are extracted directly into Asana or Airtable tracking views so follow-ups remain visible until closed.',
      },
    ],
    screenshots: [
      {
        id: 'email-org',
        src: '/assets/portfolio/email/gmail-inbox-organization.jpg',
        alt: 'Gmail primary inbox view showing categorized Primary, Promotions, and Social tabs with unread tracking and sidebar navigation',
        caption:
          'Categorized primary inbox view demonstrating smart tab separation (Primary, Promotions, Social), unread count tracking, and clean sidebar label structure for focused daily triage.',
        label: 'Inbox Categorization',
        aspectRatio: '1507 / 704',
        sourceNote: 'Original screenshot from Email Management Portfolio PDF',
      },
      {
        id: 'email-compose',
        src: '/assets/portfolio/email/gmail-compose-drafting.jpg',
        alt: 'Gmail inbox paired with a floating draft compose window for multitasking reply drafting',
        caption:
          'Side-by-side triage and reply drafting workflow using a floating compose window with draft saving, formatting tools, and scheduled send support for timely client communication.',
        label: 'Drafting & Triage Workflow',
        aspectRatio: '1592 / 548',
        sourceNote: 'Original screenshot from Email Management Portfolio PDF',
      },
      {
        id: 'email-cleared',
        src: '/assets/portfolio/email/gmail-inbox-cleared.jpg',
        alt: 'Cleaned Gmail inbox interface after triage and organization workflow, showing only one remaining thread',
        caption:
          'Post-cleanup inbox state illustrating the transition from an overloaded queue down to a single remaining active item after structured sorting, archiving, and triage.',
        label: 'Post-Cleanup Inbox State',
        aspectRatio: '1366 / 638',
        sourceNote: 'Original screenshot from Email Management Portfolio PDF',
      },
    ],
    featured: true,
    disclosureNote:
      'All screenshots above are preserved directly from the supplied Email Management Portfolio PDF as interface workflow demonstrations. Template contact placeholders from the original slide deck have been removed.',
    ctaLabel: 'Discuss Email Management',
  },
  {
    id: 'calendar-management',
    slug: 'calendar-management',
    title: 'Calendar Management & Scheduling Systems',
    shortTitle: 'Calendar Management',
    category: 'Virtual Assistance · Scheduling Operations',
    domain: 'operations',
    status: 'Active Service & Case Study',
    summary:
      'End-to-end Proton Calendar and Calendly scheduling workflows featuring dedicated calendars, automated 15- and 30-minute reminders, 15/30/45-minute booking tiers, Google Meet and Proton Meet links, and time-zone coordination.',
    overview:
      'Multi-stakeholder businesses rely on predictable scheduling across creative reviews, discovery calls, and development sprints. This case study showcases my configuration of Proton Calendar and Calendly to replace back-and-forth email scheduling with clean, repeatable booking workflows.',
    objective:
      'Eliminate double-bookings, missed handoffs, and scheduling friction by building color-coded calendars, automated notification sequences, clear conferencing links, and multi-tier self-service booking hubs.',
    responsibilities: [
      'Proton Calendar setup with dedicated scheduling calendars and color-coded organization',
      'Standardized 30-minute default event durations and structured meeting blocks',
      'Tiered automated reminders (15-minute push notification and 30-minute email alert, plus all-day 1-day-before alerts)',
      'Multi-tier Calendly hub configuration with 15-minute, 30-minute, and 45-minute event types',
      'Custom weekday and day-specific availability windows to protect deep-work blocks',
      'Remote conferencing coordination with Google Meet and Proton Meet links across time zones (including GMT+1 · Africa/Lagos)',
    ],
    tools: ['Proton Calendar', 'Calendly', 'Google Meet', 'Proton Meet', 'Time-Zone Management', 'Automated Reminders'],
    detailedSections: [
      {
        heading: '01. Proton Calendar Configuration & Automated Notifications',
        body: 'Dedicated calendars are configured with standardized 30-minute default event durations and dual reminder tracks: a 15-minute in-app notification paired with a 30-minute email alert, plus 9:00 AM day-before alerts for all-day milestones and deadlines.',
      },
      {
        heading: '02. Standardized Meeting Invites & Time-Zone Clarity',
        body: 'Every calendar invite follows a consistent structure: clear meeting title, explicit time-zone context (such as GMT+1 · Africa/Lagos), participant list, remote Proton Meet conferencing link, and concise pre-meeting agenda notes so teams show up prepared.',
      },
      {
        heading: '03. Multi-Tier Calendly Booking Hub',
        body: 'To eliminate back-and-forth scheduling emails, I configure distinct Calendly event types matched to meeting purpose and availability: 15 Minute Discovery Call (Weekdays 09:00–17:00), 30-minute Project Scope & Dev Sprint Sync (Weekdays 10:00–16:00), 30-minute Video Edit & Campaign Review (Tue/Thu 13:00–17:00), and 45-minute Marketing Automation Audit (Mon/Wed/Fri 09:00–13:00) with automatic Google Meet links.',
      },
    ],
    screenshots: [
      {
        id: 'cal-notifications',
        src: '/assets/portfolio/calendar/proton-calendar-notifications.jpg',
        alt: 'Proton Calendar Create Calendar settings dialog showing 30-minute default event duration and automated notification and email reminders',
        caption:
          'Proton Calendar configuration with 30-minute default event duration, dual event reminders (15-min notification and 30-min email), and 9:00 AM day-before all-day alerts.',
        label: 'Proton Calendar Setup',
        aspectRatio: '1472 / 697',
        sourceNote: 'Original screenshot from Calendar Management Portfolio PDF',
      },
      {
        id: 'cal-scope-sync',
        src: '/assets/portfolio/calendar/proton-calendar-scope-sync.jpg',
        alt: 'Proton Calendar event creation modal for a Portfolio and 3D Web Scope Sync meeting with remote Proton Meet link',
        caption:
          'Structured discovery and scope-sync invite showing time-zone controls, color-coded calendar assignment, participant fields, and Proton Meet remote conferencing details.',
        label: 'Client Scope Sync Invite',
        aspectRatio: '1472 / 697',
        sourceNote: 'Original screenshot from Calendar Management Portfolio PDF',
      },
      {
        id: 'cal-campaign-review',
        src: '/assets/portfolio/calendar/proton-calendar-campaign-review.jpg',
        alt: 'Proton Calendar weekly view with Video Edit and Ad Campaign Review event open, showing agenda notes and Proton Meet link',
        caption:
          'Recurring creative review workflow scheduled on the weekly grid with clear 30-minute timing, stakeholder invites, Proton Meet conferencing, and embedded agenda notes.',
        label: 'Campaign Review Scheduling',
        aspectRatio: '1472 / 697',
        sourceNote: 'Original screenshot from Calendar Management Portfolio PDF',
      },
      {
        id: 'cal-calendly-hub',
        src: '/assets/portfolio/calendar/calendly-booking-hub.jpg',
        alt: 'Calendly scheduling hub displaying four distinct event types: 15-min discovery call, 30-min sprint sync, 30-min campaign review, and 45-min automation audit',
        caption:
          'Multi-tier Calendly booking hub separating 15-, 30-, and 45-minute meeting types with custom availability windows and automatic Google Meet link generation.',
        label: 'Calendly Booking Hub',
        aspectRatio: '1472 / 697',
        sourceNote: 'Original screenshot from Calendar Management Portfolio PDF',
      },
    ],
    featured: true,
    disclosureNote:
      'All four screenshots are extracted directly at native resolution from the supplied Calendar Management Portfolio PDF without modification or substitution.',
    ctaLabel: 'Set Up Calendar Workflows',
  },
  {
    id: 'discord-management',
    slug: 'discord-management',
    title: 'Discord Community & Server Management',
    shortTitle: 'Discord Management',
    category: 'Community Operations · Server Architecture',
    domain: 'community',
    status: 'Active Service & Case Study',
    summary:
      'Complete Discord server setup, categorized channel architecture, role and permission hierarchies, onboarding and verification flows, bot automation (MEE6, Dyno, Carl-bot, Ticket Tool), moderation, anti-raid protection, and live event coordination.',
    overview:
      'Anyone can spin up a Discord server; the challenge is building a well-structured, safe, and welcoming community that runs smoothly without burning out its founders. This case study presents the server architecture, bot automation, moderation protocols, and live event workflows documented in my Discord portfolio.',
    objective:
      'Turn unstructured or brand-new Discord servers into organized, clearly permissioned, well-moderated community hubs with automated onboarding, responsive ticket support, and engaging community events.',
    responsibilities: [
      'Complete server setup from scratch with categorized channel hierarchy and clean navigation',
      'Granular role and permission configuration for owners, managers, moderators, boosters, and members',
      'Custom onboarding flows, rules/FAQ hubs, and member verification workflows',
      'Bot integration and automation using MEE6, Dyno, Carl-bot, Ticket Tool, and GiveawayBot',
      'Custom webhooks, automated stream alerts, moderation logging, leveling/XP, and event schedulers',
      'Moderation frameworks, anti-raid protection, dispute resolution, and ticket support pipelines',
      'Live event operations including community streams, tournaments, AMAs, and giveaways',
    ],
    tools: ['Discord', 'MEE6', 'Dyno', 'Carl-bot', 'Ticket Tool', 'GiveawayBot', 'Webhooks', 'Auto-Moderation'],
    detailedSections: [
      {
        heading: '01. Server Architecture & Permission Systems',
        body: 'Servers are organized into intuitive functional categories—Information (rules, announcements, giveaways, boosters), Community (general chat, topic channels, showcases, bot commands), Moderation & Support (ticket portal, locked mod logs), and Voice Channels—paired with carefully scoped role hierarchies so every channel behaves predictably.',
      },
      {
        heading: '02. Bot Integration & Workflow Automation',
        body: 'Automated utility and moderation tools reduce repetitive staff load. I configure bots including MEE6, Dyno, Carl-bot, Ticket Tool, and GiveawayBot for welcome messages, reaction roles, auto-moderation rules, audit logs, custom webhooks, stream alerts, and structured support tickets.',
      },
      {
        heading: '03. Moderation, Security & Live Event Coordination',
        body: 'Healthy communities require consistent safety standards alongside active engagement. My workflows cover anti-raid security setup, clear community guidelines, ticket-based escalation, and live event coordination for community streams, gaming lobbies, giveaways, and Q&A sessions.',
      },
    ],
    screenshots: [
      {
        id: 'discord-hub',
        src: '/assets/portfolio/discord/discord-hub-architecture.jpg',
        alt: 'Discord dark-mode server interface showing categorized Information, Community, Moderation and Support, and Voice Channels with role sidebar and bot integrations',
        caption:
          'Dark-mode community hub layout illustrating categorized channels (Information, Community, Moderation & Support, Voice), clear role groupings on the right sidebar, and bot integrations including ModBot, Ticket Tool, and MEE6.',
        label: 'Server Architecture (Dark Mode)',
        aspectRatio: '1344 / 756',
        sourceNote: 'Original screenshot from Discord Server Management Portfolio PDF',
      },
      {
        id: 'discord-events',
        src: '/assets/portfolio/discord/discord-event-live-stream.jpg',
        alt: 'Discord light-mode gaming community interface showing a live stream event channel, announcements, moderation channels, and event bots',
        caption:
          'Light-mode gaming and event layout demonstrating live stream channel organization, tournament announcements, moderation logging, ticket routing, and event/stream alert bot integrations.',
        label: 'Live Event Operations (Light Mode)',
        aspectRatio: '1344 / 756',
        sourceNote: 'Original screenshot from Discord Server Management Portfolio PDF',
      },
    ],
    featured: true,
    disclosureNote:
      'These original showcase screenshots from the Discord Server Management Portfolio PDF illustrate server layout, channel architecture, bot integrations, and event workflows. Placeholder member figures and template slides from the original PDF have been intentionally excluded; no unverified community size or growth metrics are claimed.',
    ctaLabel: 'Discuss Discord Management',
  },
  {
    id: 'pushnest',
    slug: 'pushnest',
    title: 'PushNest',
    shortTitle: 'PushNest',
    category: 'Software Development · Full-Stack Mobile Product',
    domain: 'software',
    status: 'Active Product',
    summary:
      'A mobile application and backend product built with Kotlin (Android), Firebase Authentication, Cloud Firestore, Node.js/Express on Railway, subscription management, and NOWPayments verification workflows.',
    overview:
      'PushNest is a full-stack mobile application and digital product engineered for dependable account access, cloud-synced records, and automated crypto-backed subscription verification. Alongside the Android application and Express backend, a separate native SwiftUI iOS client is actively in development.',
    objective:
      'Deliver a reliable, security-conscious mobile subscription platform combining responsive native Android UI, real-time cloud authentication/data persistence, and server-verified payment workflows.',
    responsibilities: [
      'Kotlin Android application architecture and client-side feature implementation',
      'Firebase Authentication and Cloud Firestore schema and access integration',
      'Node.js and Express backend API engineering deployed on Railway',
      'Subscription lifecycle management and NOWPayments payment integration',
      'Server-side payment verification workflows and webhook validation',
      'Security hardening, error handling, and application reliability improvements',
    ],
    tools: ['Kotlin', 'Android', 'Firebase Auth', 'Cloud Firestore', 'Node.js', 'Express', 'Railway', 'NOWPayments', 'REST APIs'],
    detailedSections: [
      {
        heading: '01. Native Android Client & Cloud Persistence',
        body: 'The primary Android client is built in Kotlin and backed by Firebase Authentication and Cloud Firestore for user identity, session management, and structured cloud data synchronization.',
      },
      {
        heading: '02. Node.js Backend & Payment Verification',
        body: 'A dedicated Node.js and Express service hosted on Railway orchestrates subscription state and integrates NOWPayments, enforcing server-side verification workflows so account entitlements depend on validated backend confirmation rather than client-side flags.',
      },
      {
        heading: '03. Reliability & Multi-Platform Direction',
        body: 'Ongoing engineering focuses on reliability, defensive error handling, and security improvements across both API routes and client sync paths. A separate native SwiftUI iOS application targeting iOS 17+ is currently in development.',
      },
    ],
    screenshots: [],
    visualKey: 'pushnest',
    externalLinks: [{ label: 'Visit pushnest.co', url: 'https://pushnest.co' }],
    featured: true,
    disclosureNote:
      'Presented strictly as a portfolio overview. This website does not connect to or interact with PushNest production systems or infrastructure.',
    ctaLabel: 'Discuss Full-Stack Projects',
  },
  {
    id: 'nexora-agent-studio',
    slug: 'nexora-agent-studio',
    title: 'NEXORA Agent Studio',
    shortTitle: 'NEXORA Agent Studio',
    category: 'AI & Automation · Platform Engineering',
    domain: 'software',
    status: 'Foundation Implemented (Active Build)',
    summary:
      'An AI agent-studio foundation built around model provider configuration, secure runtime API key handling, agent management, persistent conversations, agent-specific memory, Firebase/Firestore integration, and server-side connection testing.',
    overview:
      'NEXORA Agent Studio explores how teams configure, organize, and govern multiple AI agents inside one workspace without exposing credentials to the browser. The current codebase implements the core configuration, security, storage, and workspace foundations while inference execution workflows remain under active development.',
    objective:
      'Establish a clean, security-first architectural foundation for managing multi-provider AI agents, persistent conversation histories, and scoped memory backed by Cloud Firestore and server-side credential handling.',
    responsibilities: [
      'Model provider configuration interface and server-side connection testing endpoints',
      'Secure runtime API key handling patterns kept strictly out of client-side bundles',
      'Agent management structure with dedicated metadata and agent-specific memory models',
      'Persistent conversation storage and execution history data structures',
      'Firebase Authentication and Cloud Firestore integration with security hardening',
    ],
    tools: ['TypeScript', 'Node.js', 'Express', 'Firebase', 'Cloud Firestore', 'REST APIs', 'Security Hardening'],
    detailedSections: [
      {
        heading: '01. Implemented Foundation Features',
        body: 'The working foundation includes provider configuration management, server-side connection testing routes, secure runtime API key handling, agent creation and organization records, persistent conversation schemas, agent-specific memory boundaries, and Firestore integration with hardened access checks.',
      },
      {
        heading: '02. Work Still In Progress',
        body: 'End-to-end live inference pipelines, multi-step autonomous execution orchestration, and complete runtime evaluation loops are still unfinished and intentionally distinguished from the completed architectural foundation.',
      },
    ],
    screenshots: [],
    visualKey: 'nexora',
    featured: true,
    disclosureNote:
      'Status distinction: Provider configuration, key handling, agent/memory schemas, execution history storage, Firestore integration, security hardening, and server-side connection testing represent the implemented foundation. Full agent inference and autonomous execution capabilities are not yet complete.',
    ctaLabel: 'Discuss AI Systems',
  },
  {
    id: 'one-pound-agent',
    slug: 'one-pound-agent',
    title: 'ONE POUND AGENT',
    shortTitle: 'ONE POUND AGENT',
    category: 'AI Concept · Website Auditing',
    domain: 'software',
    status: 'Concept / Early-Stage Project',
    summary:
      'An early-stage website auditing agent concept designed to simulate real user journeys, inspect websites and web apps, surface usability and technical issues, and output structured audit reports.',
    overview:
      'ONE POUND AGENT is an early-stage product concept exploring accessible automated QA and usability auditing for independent builders, small businesses, and agencies who need actionable site feedback without enterprise tooling.',
    objective:
      'Design a workflow where an auditing agent walks through realistic user journeys on a target web app, logs friction points and broken interactions, and organizes findings into a clear, prioritized report.',
    responsibilities: [
      'Concept definition and target user-journey auditing architecture',
      'Report structure design covering usability findings, broken paths, and remediation priorities',
      'Scoping automated inspection steps versus manual verification boundaries',
    ],
    tools: ['TypeScript', 'Node.js', 'Web Auditing Concepts', 'Structured Reporting'],
    detailedSections: [
      {
        heading: '01. Intended Workflow',
        body: 'The concept envisions accepting a target site URL and core user scenarios, stepping through navigation, interactive controls, and responsive layouts, and compiling observations into a structured report teams can turn directly into engineering tasks.',
      },
      {
        heading: '02. Current Stage',
        body: 'ONE POUND AGENT is accurately classified as a concept and early-stage exploration. It is included to illustrate product-thinking and AI automation direction rather than a launched commercial product.',
      },
    ],
    screenshots: [],
    visualKey: 'one-pound',
    ctaLabel: 'Talk About Automation Concepts',
  },
  {
    id: 'earth-atlas',
    slug: 'earth-atlas',
    title: 'Earth Atlas',
    shortTitle: 'Earth Atlas',
    category: 'Web Exploration · Creative Development',
    domain: 'software',
    status: 'Exploratory Project',
    summary:
      'An exploratory web experience focused on refined visual craft, spatial presentation, clean typographic hierarchy, and thoughtful interactive exploration.',
    overview:
      'Earth Atlas is an exploratory website project created to push visual presentation, editorial pacing, and interactive layout engineering on the web.',
    objective:
      'Experiment with calm, premium web art direction, responsive composition, and clear information layering inspired by modern editorial atlases and digital monographs.',
    responsibilities: [
      'Creative direction and editorial layout exploration',
      'Responsive typography and visual hierarchy experimentation',
      'Frontend prototyping with modern TypeScript and web animation patterns',
    ],
    tools: ['TypeScript', 'JavaScript', 'Modern CSS', 'Web Architecture'],
    detailedSections: [
      {
        heading: '01. Design & Engineering Intent',
        body: 'Rather than rushing toward feature bloat, Earth Atlas serves as a sandbox for studying visual restraint, generous whitespace, responsive rhythm, and intentional motion—principles carried forward into client web work and this portfolio.',
      },
    ],
    screenshots: [],
    visualKey: 'earth-atlas',
    ctaLabel: 'Discuss Web Projects',
  },
  {
    id: 'godot-social-deduction',
    slug: 'godot-social-deduction',
    title: 'Godot Social-Deduction Game',
    shortTitle: 'Social-Deduction Game',
    category: 'Game Development · Original Concept',
    domain: 'software',
    status: 'Concept / Early Development',
    summary:
      'An original 2D pixel-art social-deduction game concept built around Godot, designed with both offline local play and online multiplayer goals in mind.',
    overview:
      'This original game concept combines classic 2D pixel-art presentation with social-deduction gameplay loops—deception, clue gathering, and group discussion—targeted for future offline and online multiplayer play.',
    objective:
      'Design a tight, replayable social-deduction experience using Godot that balances readable pixel-art environments, crisp game feel, and an architecture mindful of eventual multiplayer synchronization.',
    responsibilities: [
      'Core game loop, role mechanics, and social-deduction ruleset design',
      '2D pixel-art aesthetic direction and scene readability planning',
      'Godot project exploration for offline play prototyping and future multiplayer architecture',
    ],
    tools: ['Godot', '2D Pixel Art', 'Game Design', 'State Architecture'],
    detailedSections: [
      {
        heading: '01. Gameplay & Multiplayer Goals',
        body: 'The project targets two clear milestones: first proving the core social-deduction loop and visual readability in an offline setting, and then extending toward synchronized online multiplayer rooms so players can join matches remotely.',
      },
    ],
    screenshots: [],
    visualKey: 'godot-game',
    ctaLabel: 'Discuss Game Prototyping',
  },
  {
    id: 'pushnest-ios',
    slug: 'pushnest-ios',
    title: 'PushNest iOS',
    shortTitle: 'PushNest iOS',
    category: 'Software Development · Native iOS (SwiftUI)',
    domain: 'software',
    status: 'In Development',
    summary:
      'A separate native SwiftUI iOS application targeting iOS 17+, bringing the PushNest product experience to Apple devices with native navigation and platform conventions.',
    overview:
      'PushNest iOS is a standalone native Apple client written in Swift and SwiftUI for iOS 17 and newer. It is built separately from the Kotlin Android app so it can follow native iOS ergonomics, interaction patterns, and lifecycle management.',
    objective:
      'Provide iPhone users with a fluid, native SwiftUI client aligned with the existing PushNest backend, authentication, and subscription workflows.',
    responsibilities: [
      'Native SwiftUI interface design targeting iOS 17+ APIs and navigation patterns',
      'Swift state management and API integration planning with the PushNest backend',
      'Maintaining functional parity alongside the Kotlin Android client without compromising iOS conventions',
    ],
    tools: ['Swift', 'SwiftUI', 'iOS 17+', 'REST APIs', 'Firebase Concepts', 'Git'],
    detailedSections: [
      {
        heading: '01. Native Platform Approach',
        body: 'Rather than wrapping a cross-platform shell around the product, PushNest iOS is developed separately in SwiftUI to take advantage of modern iOS 17+ navigation, smooth native transitions, and responsive layout primitives.',
      },
      {
        heading: '02. Current Status',
        body: 'The application is actively in development and presented here to document multi-platform software engineering work across Kotlin Android, SwiftUI iOS, and Node.js backend systems.',
      },
    ],
    screenshots: [],
    visualKey: 'pushnest-ios',
    disclosureNote:
      'Currently in development as a separate native SwiftUI application alongside PushNest Android.',
    ctaLabel: 'Discuss Mobile App Work',
  },
];

export const getProjectBySlug = (slug: string): ProjectItem | undefined =>
  PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

export const getAdjacentProjects = (slug: string) => {
  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  const prev =
    PORTFOLIO_PROJECTS[(index - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length];
  const next = PORTFOLIO_PROJECTS[(index + 1) % PORTFOLIO_PROJECTS.length];
  return { prev, next };
};

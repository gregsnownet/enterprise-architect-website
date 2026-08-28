/**
 * Site content.
 *
 * Every string here is lifted verbatim from the design handoff
 * (design_handoff_site_refresh/design-reference/Gregory Snow Site.dc.html).
 * It is final, copy-edited content reconciled against the 2026 resume —
 * do not paraphrase or regenerate it. Content is static data, never state.
 */

export const SITE = {
  name: 'Gregory Snow',
  role: 'Solution Architect · San Diego',
  monogram: 'GS',
  email: 'gregoryasnow@gmail.com',
  domain: 'gregsnow.net',
  year: 'MMXXVI'
};

export const TABS = [
  { key: 'about', label: 'About', numeral: 'I', chapter: 'Chapter one' },
  { key: 'projects', label: 'Projects', numeral: 'II', chapter: 'Chapter two' },
  { key: 'experience', label: 'Experience', numeral: 'III', chapter: 'Chapter three' },
  { key: 'skills', label: 'Skills', numeral: 'IV', chapter: 'Chapter four' },
  { key: 'contact', label: 'Contact', numeral: 'V', chapter: 'Chapter five' }
];

export const STANDFIRSTS = {
  about: null,
  projects:
    'Side projects from the past several months — each one a problem I actually had, built with an AI pair, taken as far as it deserved to go. One of them is deliberately still an idea.',
  experience:
    'Twenty years, six roles, one long argument with legacy infrastructure. Open any role for the full detail.',
  skills: 'Things I have used in earnest, not things I have read about.',
  contact:
    'Hiring, speaking, mentorship, or a technical argument — all welcome. I read everything that comes in.'
};

export const HERO = {
  kicker: 'Enterprise architecture · Navy Enterprise Networks · AI-built software',
  headline: 'I architect enterprise systems — and lately I build the software myself.',
  lead:
    'Twenty years designing IT for defense, healthcare, and legal organizations. Today I lead technical delivery for a 90-person team on Navy Enterprise Networks, and I use AI coding tools daily to take an idea from whiteboard to deployed software in days rather than quarters.',
  primaryCta: 'Six projects, most built with AI',
  secondaryCta: 'Get in touch',
  strip: ['32.7157° N, 117.1611° W', 'Twenty years in IT', 'Ships code on weekends']
};

export const FACTS = [
  { label: 'Years in IT', value: 'Twenty' },
  { label: 'Clearance', value: 'Top Secret / SCI, active' },
  { label: 'Current focus', value: 'Navy Enterprise Networks' },
  { label: 'Based in', value: 'San Diego, California' }
];

export const ABOUT_PARAGRAPHS = [
  'I started as a systems analyst racking servers and I never stopped being hands-on. That is the through-line: I can hold an enterprise architecture in my head and still open a terminal. Over twenty years I have carried Windows Server, Active Directory, PKI, Exchange, and Azure estates through migrations, audits, and outages in places where downtime is measured in patient care or mission readiness.',
  'What changed in the last two years is speed. I use Claude, Copilot, and ChatGPT the way I once used a lab: to draft solution designs, generate and review automation, pressure-test architecture decisions, and turn engineering documentation around in an afternoon. My team ships faster because the boring sixty percent is now a conversation. I am careful about it — AI drafts, engineers own, and nothing reaches a production Navy network without a person who can defend every line of it.',
  'I also build my own software now, which I did not do five years ago: iOS apps, web platforms, cloud infrastructure. It has made me a better architect. Once you have shipped and maintained an application yourself, you write very different requirements for the people who do it at scale.'
];

export const ACCOMPLISHMENTS = [
  'Technical Lead for a 90+ person team delivering IT solutions across OCONUS Navy Enterprise Networks.',
  'Brought generative AI into real engineering delivery — design, automation, and documentation — on a program where nothing ships unreviewed.',
  'Built the strategy and architecture enabling Navy M365 and Azure services in OCONUS regions.',
  'Architected secure hybrid cloud for federal agencies and modernized legacy estates into platforms teams can actually maintain.',
  'Ran "Tier Zero" clinical systems for a Level I trauma center, where uptime is measured in patient care.',
  'Managed global infrastructure of 600+ servers across 16 sites, including a 6TB public folder migration and a full Exchange modernization.'
];

export const GOALS = [
  {
    title: 'AI in regulated environments',
    description:
      'Make AI-assisted engineering a defensible, auditable practice inside government and enterprise IT — not a shadow tool.'
  },
  {
    title: 'Architecture that ships',
    description:
      'Keep closing the gap between the diagram and the deployed system by building alongside the teams I lead.'
  },
  {
    title: 'Hybrid cloud, hard places',
    description: 'Extend secure Azure and M365 capability into constrained and disconnected environments.'
  },
  {
    title: 'Engineers, not resources',
    description:
      'Grow technical people into architects — mentorship, real ownership, and career paths that reward depth.'
  }
];

export const PROJECTS = [
  {
    title: 'sdclinic.ai',
    status: 'Pre-launch',
    slot: 'shot-sdclinic',
    shotWidth: '300px',
    shotAspect: '16 / 10',
    shotAlt: 'The sdclinic.ai marketing site, showing the three-agent clinic operations product',
    idea: 'Small medical practices lose real money to billing errors and denied claims nobody has time to chase.',
    description:
      'A clinic-operations product concept built around three AI agents — a billing auditor, a scheduling assistant, and a claims-denial handler — plus the marketing site, the security and compliance pages, and an animated product walkthrough I authored end to end. Contact intake runs through API Gateway and Lambda into an encrypted S3 bucket; the AWS footprint is defined in Terraform with a HIPAA-minded posture from the first commit.',
    outcome: 'Concept to a publishable, compliance-reviewed site with a working intake pipeline — solo.',
    stack: ['React', 'AWS Lambda', 'API Gateway', 'Terraform', 'Amplify', 'Claude']
  },
  {
    title: 'Moderate Populist',
    status: 'Live',
    url: 'https://www.moderatepopulist.org',
    urlLabel: 'moderatepopulist.org',
    slot: 'shot-moderate-populist',
    shotWidth: '300px',
    shotAspect: '16 / 10',
    shotAlt: 'The Moderate Populist home page, showing the issues library and monthly spotlight',
    idea: 'Political argument online is cheap; usable civic tools are not. I wanted a site that helps people act rather than shout.',
    description:
      'A full Next.js publication and toolset: an issues library with a monthly spotlight, a "where do you stand" stance quiz that routes readers to matching conversation scripts, find-your-representative lookups with call and email templates, and a printable pocket card. Content is modelled as data rather than pages, with authentication, a newsletter endpoint, DynamoDB, and SES behind it.',
    outcome: 'Three design revisions and a full content expansion shipped in months of evenings, not years.',
    stack: ['Next.js', 'React', 'TypeScript', 'DynamoDB', 'SES', 'Tailwind']
  },
  {
    title: 'Wine Reader',
    status: 'Working build',
    slot: 'shot-wine-reader',
    shotWidth: '190px',
    shotAspect: '9 / 16',
    shotAlt:
      'The Wine Reader iOS app, showing the cellar list with two catalogued bottles and their varietal, region, and vintage',
    idea: 'Point a phone at a wine label and have the bottle catalogued before you set it down.',
    description:
      'A SwiftUI iOS app that runs Apple Vision OCR on a bottle label and parses the raw text into structured fields — vintage, varietal, alcohol, volume, country, region, price — then pre-fills an editable entry and syncs the collection to Firebase with the photograph and a confidence score. Recognition runs on-device, so it works offline and costs nothing per scan.',
    outcome: 'Replaced a failing paid-API approach with on-device recognition: instant, offline, free.',
    stack: ['Swift', 'SwiftUI', 'Apple Vision OCR', 'Firebase']
  },
  {
    title: 'Notes & Reminders',
    status: 'In testing',
    slot: 'shot-notes-reminders',
    shotWidth: '190px',
    shotAspect: '9 / 16',
    shotAlt:
      'The Notes & Reminders iOS app, showing the Library screen with Reminders, Notes, Lists, Goals, Travel, and Birthdays above a set of smart lists',
    idea: 'One capture system for notes, goals, calls, and trips — without renting four apps to hold it.',
    description:
      'A SwiftUI app with cloud sync and a security model I designed deliberately: Keychain-backed credentials, field encryption, input validation, network-security checks, and Firestore rules under test. Beyond notes it handles goals, lists, itineraries with location search, holiday awareness, call history, and a scheduled-notification engine.',
    outcome: 'Fifty-plus Swift files of working app — and a much sharper sense of what mobile teams are up against.',
    stack: ['Swift', 'SwiftUI', 'Firestore', 'Keychain', 'MapKit']
  },
  {
    title: 'Chess Tutor',
    status: 'Prototype',
    slot: 'shot-chess-tutor',
    shotWidth: '190px',
    shotAspect: '9 / 16',
    shotAlt:
      'The Chess Tutor iOS app, showing the board at the opening position with a prompt to move and an explanation of the Open Game',
    idea: 'Teach the game while you play it, instead of making the beginner read first.',
    description:
      'An iOS chess app where the AI opponent is also the teaching device: full rule and move validation, a search-and-evaluation engine with capture prioritisation and positional weighting, hints on demand, and long-press explanations of any piece’s movement and special rules.',
    outcome: 'A clean study in game logic and AI evaluation, built as an exercise in learning Swift by shipping.',
    stack: ['Swift', 'SwiftUI', 'MVVM', 'Minimax evaluation']
  },
  {
    // Deliberately has no screenshot plate — an empty frame would contradict the point.
    title: 'AI Recipe Book',
    status: 'In ideation',
    idea: 'Cook from what is already in the house — a recipe book that reasons about your pantry, not your search terms.',
    description:
      'Currently a sketch and a repository. I am still working through the model choice, the ingredient-substitution logic, and whether it earns its place as an app at all or belongs inside a kitchen surface I already use, before I write the first screen.',
    outcome: 'Deliberately unbuilt. Not every idea should survive the whiteboard.',
    stack: ['Concept', 'LLM prompt design', 'Undecided']
  }
];

export const SUMMARY =
  'Enterprise infrastructure architect and technical leader with twenty years designing, modernizing, and operating mission-critical Microsoft environments across defense, healthcare, legal, and professional services. I deliver secure infrastructure in classified and unclassified DoD environments, lead and mentor engineering teams, define technology roadmaps, advise executive and government stakeholders, and translate mission requirements into solutions that are secure, scalable, and actually supportable.';

export const FRAMEWORKS = [
  'NIST SP 800-53',
  'NIST SP 800-171',
  'RMF',
  'DISA STIG',
  'CMMC readiness',
  'Zero Trust & segmentation',
  'DFARS',
  'HIPAA / PCI'
];

export const EXPERIENCES = [
  {
    title: 'Senior Lead Systems Engineer | Solution Architect',
    company: 'Booz Allen Hamilton',
    years: 'Sep 2019 — Present',
    description:
      'Technical lead and senior technical authority for enterprise Windows infrastructure services supporting the U.S. Navy’s OCONUS enterprise network program. I lead a team of Windows Server engineers building enterprise IT solutions deployed at Naval sites worldwide, and own solution architecture, technical review of every engineered solution, engineering capacity development, and the identification of new value opportunities for the client.',
    achievements: [
      'Serve as senior technical lead across Active Directory, PKI, Exchange, MECM, storage, and messaging services, and as escalation point for complex, high-risk engineering and operational issues',
      'Use generative AI tools to expedite engineering solution development, automation, and documentation delivery',
      'Define infrastructure modernization strategies and technical roadmaps; brief government stakeholders on solution recommendations, architectural risk, and technology investment options',
      'Architect secure solutions aligned with NIST SP 800-53, RMF, and DISA STIG requirements, supporting accreditation, audit, and continuous-monitoring activities in classified environments',
      'Support Microsoft cloud and hybrid identity initiatives spanning Azure Government and GCC High services',
      'Champion automation and Infrastructure-as-Code practices, using PowerShell-driven builds and configuration management to standardize deployments and reduce delivery time and configuration drift',
      'Engineer secure server baseline builds, including STIG hardening, Group Policy engineering, and PKI certificate validation infrastructure for DoD PKI integration',
      'Lead onsite and remote installation and upgrade of domain controllers, file, backup, and MECM infrastructure across OCONUS Naval sites',
      'Mentor and train the server engineering team through design reviews, coaching, and knowledge sharing; review and approve enterprise solutions prior to deployment',
      'Represent OCONUS interests to the Navy program office and serve as IT functional lead for recruiting systems engineers and architects'
    ]
  },
  {
    title: 'Systems Engineer III',
    company: 'Draper Laboratory',
    years: 'Jul 2017 — Sep 2019',
    description:
      'Developed secure Windows Server information systems for classified and unclassified environments with a focus on DFARS and NIST SP 800-171 compliance and security posture. Primarily responsible for the messaging environment, Active Directory, and identity management.',
    achievements: [
      'Implemented DoD STIG security hardening across the enterprise using Group Policy',
      'Engineered and supported the Exchange 2016 upgrade and related mail transport infrastructure',
      'Implemented multi-factor authentication using smart cards on servers and desktops to meet DFARS and NIST SP 800-171 requirements',
      'Built custom directory replication with Microsoft Identity Manager',
      'Leveraged SCOM and SolarWinds to ensure system health, availability, and monitoring coverage'
    ]
  },
  {
    title: 'Senior Systems Engineer',
    company: 'Boston Medical Center',
    years: 'Oct 2014 — Jul 2017',
    description:
      'Responsible for the health and reliability of “Tier Zero” applications in an always-on healthcare environment, and point of contact for all Microsoft solutions including Active Directory, Exchange, Lync, PKI, TMG, and ADFS.',
    achievements: [
      'Deployed and supported servers for patient-facing clinical applications, partnering with EMR vendors to ensure uptime for patient-critical systems on a 24x7 on-call rotation',
      'Deployed ADFS federation establishing secure trust with external cloud providers',
      'Assisted the 802.1X rollout using Microsoft PKI for authenticated network access',
      'Deployed secure, HIPAA and PCI-compliant virtual and physical server build processes, Group Policy design, and Active Directory security auditing',
      'Provided infrastructure support to the Information Security, Desktop, and Clinical Application Engineering teams'
    ]
  },
  {
    title: 'Systems Administrator',
    company: 'Bingham McCutchen, LLP',
    years: 'Apr 2012 — Oct 2014',
    description:
      'Member of the engineering team responsible for 600+ physical and virtual servers across 16 global sites at a large international law firm, with primary ownership of Active Directory, messaging, and mobility.',
    achievements: [
      'Planned and executed the Exchange 2003 to 2013 migration, including requirements gathering, dependency analysis, a 6TB public folder migration, and disaster recovery planning and exercises',
      'Architected and deployed a two-tier Microsoft Certificate Authority and a perimeter SMTP mail gateway for protection against email-based threats',
      'Designed and implemented enterprise data protection with CommVault Simpana and Dell vRanger, protecting 80+ TB weekly',
      'Administered VMware ESXi, HP blade servers, and 3PAR and NetApp storage',
      'Designed Enterprise Vault archiving and migrated from Autonomy EAS',
      'Led the change management process coordinating changes across all desktops and servers; deployed SolarWinds and EM7 monitoring to increase uptime',
      'Managed mobile device management across BES, iOS, and Android supporting the firm’s data loss prevention initiative'
    ]
  },
  {
    title: 'Systems Administrator',
    company: 'Symmes Maini & McKee Associates',
    years: 'Jan 2010 — Apr 2012',
    description:
      'Responsible for all server engineering, maintenance, and administration for the firm’s IT infrastructure, including Active Directory, Exchange, SQL Server, CheckPoint firewalls, and VMware ESXi.',
    achievements: [
      'Administered and upgraded Cisco Unified Call Manager; led VOIP integration for 180 employees across 3 offices, adding conferencing and productivity services',
      'Performed VMware ESXi provisioning and physical-to-virtual migrations, reducing the server footprint',
      'Administered EMC CLARiiON storage with MPIO',
      'Migrated mailboxes and public folders to Exchange 2010',
      'Designed Symantec Backup Exec data protection and recovery routines',
      'Planned and deployed the network build-out connecting a new Chapel Hill, North Carolina office'
    ]
  },
  {
    title: 'Systems Analyst',
    company: 'Symmes Maini & McKee Associates',
    years: 'Aug 2005 — Jan 2010',
    description:
      'Analyzed, developed, and tested technical solutions supporting architects, engineers, and designers, and introduced server virtualization to consolidate datacenter hardware.',
    achievements: [
      'Introduced server virtualization for consolidation',
      'Migrated Exchange 2003 to 2007 and developed the firm’s disaster recovery plan',
      'Deployed CheckPoint firewalls with site-to-site VPN between remote offices',
      'Implemented Barracuda anti-spam protection',
      'Selected and implemented SharePoint Server for departmental collaboration',
      'Adopted Windows Deployment Services for desktop and server imaging'
    ]
  }
];

export const EDUCATION = {
  school: 'Wentworth Institute of Technology',
  degree: 'B.S., Computer Networks and Information Systems',
  where: 'Boston, Massachusetts · 2007'
};

export const CERTIFICATIONS = [
  'CASP+ — CompTIA Advanced Security Practitioner',
  'Microsoft Certified: Azure Solutions Architect Expert',
  'Microsoft Certified: Azure Administrator Associate',
  'AWS Certified Solutions Architect — Associate',
  'MCITP — Windows Server 2008, 2012, 2016',
  'VMware Certified Professional'
];

export const SKILL_GROUPS = [
  {
    category: 'AI & Development',
    items: [
      'Claude, ChatGPT, GitHub Copilot',
      'AI-assisted solution design',
      'React, Next.js, TypeScript',
      'Swift & SwiftUI',
      'PowerShell automation',
      'Terraform & IaC',
      'Git and GitHub workflows'
    ]
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      'Azure Government / GCC High',
      'Microsoft Azure & M365',
      'Amazon Web Services',
      'Hybrid cloud architecture',
      'VMware ESXi',
      'Windows Server 2008–2019'
    ]
  },
  {
    category: 'Identity & Security',
    items: [
      'Active Directory',
      'DoD PKI & smart-card MFA',
      'ADFS & SAML federation',
      'Zero Trust & segmentation',
      'NIST 800-53 / 800-171, RMF',
      'DISA STIG & CMMC readiness',
      '802.1x authentication',
      'HIPAA, PCI, DFARS'
    ]
  },
  {
    category: 'Messaging & Endpoints',
    items: ['Exchange Server 2003–2019', 'MECM / SCCM', 'SharePoint Server', 'Mobile device management']
  },
  {
    category: 'Networking & Continuity',
    items: [
      'DNS, DHCP, TCP/IP',
      'CheckPoint firewall',
      'Cisco Unified Call Manager',
      'NetApp, 3PAR, EMC storage',
      'CommVault & Enterprise Vault',
      'Disaster recovery planning'
    ]
  },
  {
    category: 'Leadership',
    items: [
      'Technical leadership of 90+ person teams',
      'Solution roadmaps & scoping',
      'Executive and government briefings',
      'Stakeholder management',
      'Change management',
      'Mentorship & talent development'
    ]
  }
];

export const CONTACT = {
  intro:
    'The form opens your own mail client — no tracking, no CRM, no autoresponder. Direct routes below if you prefer.',
  routes: [
    { label: 'Email', text: 'gregoryasnow@gmail.com', href: 'mailto:gregoryasnow@gmail.com' },
    { label: 'LinkedIn', text: 'linkedin.com/in/grsnow', href: 'https://www.linkedin.com/in/grsnow/', external: true },
    { label: 'GitHub', text: 'github.com/gregsnownet', href: 'https://github.com/gregsnownet', external: true },
    { label: 'Résumé', text: 'Download PDF', href: '/Gregory_Snow_Resume.pdf', download: true }
  ]
};

export const COLOPHON =
  'Set in Cormorant Garamond and Lora. Written, built, and deployed by me — React on AWS, with an AI pair and no template. San Diego, California.';

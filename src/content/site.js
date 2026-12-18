/**
 * Site content.
 *
 * Every string here is lifted verbatim from the design handoff
 * (design_handoff_site_refresh/design-reference/Gregory Snow Site.dc.html).
 * It is final, copy-edited content — do not paraphrase or regenerate it.
 * Content is static data, never state.
 *
 * Two removals the handoff asks us to respect, so nobody "fixes" them back
 * from the resume: no clearance information anywhere, and no cheeky taglines.
 */

export const SITE = {
  name: 'Gregory Snow',
  role: 'Enterprise IT Solutions Architect',
  monogram: 'GS',
  email: 'gregoryasnow@gmail.com',
  domain: 'gregsnow.net',
  year: '2026'
};

export const TABS = [
  { key: 'about', label: 'About', numeral: '01', path: 'about' },
  { key: 'projects', label: 'Projects', numeral: '02', path: 'projects' },
  { key: 'experience', label: 'Experience', numeral: '03', path: 'experience' },
  { key: 'skills', label: 'Capabilities', numeral: '04', path: 'capabilities' },
  { key: 'contact', label: 'Contact', numeral: '05', path: 'contact' }
];

export const STANDFIRSTS = {
  about: null,
  projects:
    'Applications and platforms I designed, built, and deployed over the past several months — each one AI-accelerated from concept to working software. The last is still in design, on purpose.',
  experience: null,
  skills: 'Technologies I have delivered in production, not surveyed from a distance.',
  contact:
    'Hiring, speaking, mentorship, or a technical problem worth solving — I read everything that comes in.'
};

export const HERO = {
  kicker: 'Navy enterprise IT · Azure Government & GCC High · AI-accelerated delivery',
  headline: 'Enterprise systems that move',
  headlineAccent: 'at mission speed.',
  lead:
    'I am an Enterprise IT Solutions Architect with twenty years designing, securing, and modernizing mission-critical infrastructure for defense, healthcare, and legal organizations. Today I lead technical delivery for a 90-person team on the U.S. Navy’s overseas enterprise networks — bringing Microsoft 365, Azure Government, and GCC High to Naval sites worldwide, and using AI-accelerated engineering to move solutions from concept to production in days.',
  primaryCta: 'View the work →',
  secondaryCta: 'Start a conversation',
  proof: [
    'Twenty years enterprise IT',
    '90+ person delivery team',
    'Azure Solutions Architect Expert',
    'Azure Government · GCC High · M365',
    'NIST 800-53 · RMF · DISA STIG'
  ]
};

export const FACTS = [
  { label: 'Discipline', value: 'Enterprise architecture' },
  { label: 'Certification', value: 'Azure Solutions Architect Expert' },
  { label: 'Current focus', value: 'Navy overseas enterprise cloud' },
  { label: 'Platforms', value: 'Azure Government · GCC High' },
  { label: 'Based in', value: 'San Diego, California' }
];

export const ABOUT_PARAGRAPHS = [
  'I translate mission requirements into architecture that is secure, scalable, and genuinely supportable. Twenty years in, the through-line is that I have never stopped being hands-on — I set enterprise architecture direction and stay close enough to the build to validate it. I have carried Windows Server, Active Directory, PKI, Exchange, and Azure estates through migrations, audits, and outages in environments where downtime is measured in patient care or mission readiness.',
  'What changed in the last two years is velocity. I use Claude, Copilot, and ChatGPT the way I once used a lab: to draft solution designs, generate and review automation, pressure-test architecture decisions, and turn engineering documentation around in an afternoon. My team delivers faster because the mechanical work is now a conversation. The discipline matters as much as the speed — AI drafts, engineers own, and nothing reaches a production Navy network without a person who can defend every line of it.',
  'I build software myself: iOS applications, web platforms, cloud infrastructure. It has made me a better architect. Once you have shipped and maintained an application end to end, you write sharper requirements for the teams who do it at scale.'
];

/* A deliberate emphasis: Greg asked for the Azure Solutions Architect Expert
   certification to be highlighted. Keep it prominent. */
export const CERT_CALLOUT = {
  kicker: 'Lead certification',
  title: 'Microsoft Certified: Azure Solutions Architect Expert',
  body:
    'The expert-level Microsoft credential for designing infrastructure, identity, security, and governance on Azure — the discipline behind the Navy’s Azure Government and GCC High deployments I architect today.'
};

/* "Navy enterprise cloud — what I deliver": the six areas of the current role,
   shown in About between the intro and Selected impact. */
export const MISSION = [
  { title: 'Cloud enablement', description: 'Set the strategy that brings Microsoft 365 and Azure Government services to Navy users across overseas regions.' },
  { title: 'Hybrid identity', description: 'Lead hybrid identity across Azure Government and GCC High, giving users secure cloud access built on Active Directory and DoD PKI.' },
  { title: 'Security & accreditation', description: 'Design to NIST SP 800-53, RMF, and DISA STIG from the outset, so security is built in ahead of accreditation, audit, and continuous monitoring.' },
  { title: 'Core infrastructure', description: 'Senior technical authority for identity, PKI, messaging, endpoint management, and storage at Naval sites worldwide, and escalation point for high-risk issues.' },
  { title: 'Automation & IaC', description: 'Automated, standardized builds that shorten delivery time and reduce configuration drift across the estate.' },
  { title: 'AI-accelerated engineering', description: 'Generative AI introduced as a governed part of delivery, speeding design, automation, and documentation while engineers review every change.' }
];

export const ACCOMPLISHMENTS = [
  'Lead technical delivery for a 90+ person team across the U.S. Navy’s overseas enterprise networks.',
  'Established generative AI as a governed part of engineering delivery — design, automation, and documentation — on a program where nothing ships unreviewed.',
  'Architected the strategy enabling Navy Microsoft 365 and Azure Government services across overseas regions.',
  'Delivered secure hybrid cloud for federal agencies and modernized legacy estates into platforms teams can maintain.',
  'Sustained "Tier Zero" clinical systems for a Level I trauma center, where uptime is measured in patient care.',
  'Operated global infrastructure of 600+ servers across 16 sites, including a 6TB migration and full Exchange modernization.'
];

export const GOALS = [
  {
    title: 'AI at enterprise scale',
    description:
      'Make AI-accelerated engineering a governed, auditable practice inside regulated IT — measurable, defensible, and repeatable.'
  },
  {
    title: 'Architecture that ships',
    description:
      'Keep closing the distance between the design and the deployed system by building alongside the teams I lead.'
  },
  {
    title: 'Cloud in hard places',
    description:
      'Extend secure Azure and M365 capability into constrained, disconnected, and mission-critical environments.'
  },
  {
    title: 'Engineers into architects',
    description: 'Grow technical people through real ownership, mentorship, and career paths that reward depth.'
  }
];

export const PROJECTS = [
  {
    title: 'sdclinic.ai',
    status: 'Pilot open',
    url: 'https://sdclinic.ai',
    urlLabel: 'sdclinic.ai',
    slot: 'shot-sdclinic',
    shotWidth: '380px',
    shotAspect: '3158 / 1520',
    shotAlt:
      'The sdclinic.ai home page, showing the encounters view with the billing auditor agent and its denial-risk findings',
    idea: 'California chiropractic practices carry the documentation and compliance load of a hospital with the staff of a small business.',
    description:
      'A vertical AI platform now in pilot with San Diego County practices: ambient SOAP charting, denial-aware claims handling, AI scheduling, and service recommendations, delivered bilingually in English and Spanish. Compliance was an architectural requirement, not a page — HIPAA, CMIA, California Board of Chiropractic Examiners, and AB 3030 all shaped the design. Contact intake runs through API Gateway and Lambda into encrypted storage, with the AWS footprint defined in Terraform.',
    outcome:
      'Concept to a live, compliance-reviewed product with a working intake pipeline — designed, built, and deployed solo.',
    stack: ['React', 'AWS Lambda', 'API Gateway', 'Terraform', 'Amplify', 'Claude']
  },
  {
    title: 'Moderate Populist',
    status: 'Live',
    url: 'https://www.moderatepopulist.org',
    urlLabel: 'moderatepopulist.org',
    slot: 'shot-moderate-populist',
    shotWidth: '380px',
    shotAspect: '2504 / 1568',
    shotAlt: 'The Moderate Populist front page, showing the common-ground headline and the issue statistics',
    idea: 'Civic tools should help people act, not argue. I wanted a platform that turns opinion into participation.',
    description:
      'A full Next.js civic almanac: 26 sourced issues each opening on measured common ground, an eight-question stance quiz that needs no account and routes readers to matching talking points, a solutions library, and a biweekly dispatch. Content is modelled as data rather than pages, with authentication, a newsletter endpoint, DynamoDB, and SES behind it — and a deliberate no-tracking, no-corporate-donor posture built into the architecture.',
    outcome: 'Live and expanding: 26 issues mapped, three design revisions, built in months of evenings.',
    stack: ['Next.js', 'React', 'TypeScript', 'DynamoDB', 'SES', 'Tailwind']
  },
  {
    title: 'Wine Reader',
    status: 'Working build',
    slot: 'shot-wine-reader',
    shotWidth: '200px',
    shotAspect: '9 / 16',
    shotAlt:
      'The Wine Reader iOS app, showing the cellar list with two catalogued bottles and their varietal, region, and vintage',
    idea: 'Point a phone at a wine label and have the bottle catalogued before you set it down.',
    description:
      'A SwiftUI iOS app that runs Apple Vision OCR on a bottle label and parses the raw text into structured fields — vintage, varietal, alcohol, volume, country, region, price — then pre-fills an editable entry and syncs the collection to Firebase with the photograph and a confidence score. Recognition runs on-device, so it works offline at no per-scan cost.',
    outcome: 'Replaced a failing paid-API approach with on-device recognition: instant, offline, free.',
    stack: ['Swift', 'SwiftUI', 'Apple Vision OCR', 'Firebase']
  },
  {
    title: 'Notes & Reminders',
    status: 'In testing',
    slot: 'shot-notes-reminders',
    shotWidth: '200px',
    shotAspect: '9 / 16',
    shotAlt:
      'The Notes & Reminders iOS app, showing the Library screen with Reminders, Notes, Lists, Goals, Travel, and Birthdays above a set of smart lists',
    idea: 'One capture system for notes, goals, calls, and trips — without renting four apps to hold it.',
    description:
      'A SwiftUI app with cloud sync and a deliberately engineered security model: Keychain-backed credentials, field encryption, input validation, network-security checks, and Firestore rules under test. Beyond notes it handles goals, lists, itineraries with location search, holiday awareness, call history, and a scheduled-notification engine.',
    outcome: 'Fifty-plus Swift files in production testing, and a sharper view of what mobile teams face.',
    stack: ['Swift', 'SwiftUI', 'Firestore', 'Keychain', 'MapKit']
  },
  {
    title: 'Chess Tutor',
    status: 'Prototype',
    slot: 'shot-chess-tutor',
    shotWidth: '200px',
    shotAspect: '9 / 16',
    shotAlt:
      'The Chess Tutor iOS app, showing the board at the opening position with a prompt to move and an explanation of the Open Game',
    idea: 'Teach the game while you play it, instead of making the beginner read first.',
    description:
      'An iOS chess app where the AI opponent is also the teaching device: full rule and move validation, a search-and-evaluation engine with capture prioritisation and positional weighting, hints on demand, and long-press explanations of any piece’s movement and special rules.',
    outcome: 'A focused study in game logic and AI evaluation, built by shipping rather than reading.',
    stack: ['Swift', 'SwiftUI', 'MVVM', 'Minimax evaluation']
  },
  {
    // No plate: this is the "In design" entry, and an empty frame would
    // contradict the point.
    title: 'AI Recipe Book',
    status: 'In design',
    idea: 'Cook from what is already in the house — a recipe engine that reasons about your pantry, not your search terms.',
    description:
      'Currently a specification and a repository. I am working through the model choice, the ingredient-substitution logic, and whether it earns its place as a standalone app or belongs inside a kitchen surface people already use, before the first screen gets built.',
    outcome: 'Deliberately unbuilt. Judgment about what not to build is part of the discipline.',
    stack: ['Concept', 'LLM prompt design', 'Architecture in review']
  }
];

export const SUMMARY =
  'Enterprise IT Solutions Architect and technical leader with twenty years designing, modernizing, and operating mission-critical Microsoft and cloud environments across defense, healthcare, legal, and professional services. I deliver secure infrastructure in demanding regulated environments, lead and mentor engineering teams, define technology roadmaps, advise executive and government stakeholders, and translate mission requirements into solutions that are secure, scalable, and supportable.';

export const FRAMEWORKS = [
  'NIST SP 800-53',
  'NIST SP 800-171',
  'RMF',
  'DISA STIG',
  'CMMC readiness',
  'Zero Trust',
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
      'Architect secure solutions aligned with NIST SP 800-53, RMF, and DISA STIG requirements, supporting accreditation, audit, and continuous-monitoring activities',
      'Lead Microsoft cloud and hybrid identity initiatives spanning Azure Government and GCC High services',
      'Champion automation and Infrastructure-as-Code practices, using PowerShell-driven builds and configuration management to standardize deployments and reduce delivery time and configuration drift',
      'Engineer secure server baseline builds, including STIG hardening, Group Policy engineering, and PKI certificate validation infrastructure for DoD PKI integration',
      'Lead onsite and remote installation and upgrade of domain controllers, file, backup, and MECM infrastructure across OCONUS Naval sites',
      'Mentor and develop the server engineering team through design reviews, coaching, and knowledge sharing; review and approve enterprise solutions prior to deployment',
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
      'Responsible for the health and reliability of "Tier Zero" applications in an always-on healthcare environment, and point of contact for all Microsoft solutions including Active Directory, Exchange, Lync, PKI, TMG, and ADFS.',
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
  { label: 'Microsoft Certified: Azure Solutions Architect Expert', featured: true },
  { label: 'CASP+ — CompTIA Advanced Security Practitioner' },
  { label: 'Microsoft Certified: Azure Administrator Associate' },
  { label: 'AWS Certified Solutions Architect — Associate' },
  { label: 'MCITP — Windows Server 2008, 2012, 2016' },
  { label: 'VMware Certified Professional' }
];

export const SKILL_GROUPS = [
  {
    category: 'AI & Development',
    items: [
      'Claude, ChatGPT, GitHub Copilot',
      'AI-accelerated solution design',
      'React, Next.js, TypeScript',
      'Swift & SwiftUI',
      'PowerShell automation',
      'Terraform & Infrastructure-as-Code',
      'Git and GitHub workflows'
    ]
  },
  {
    category: 'Cloud & Architecture',
    items: [
      'Azure Solutions Architecture',
      'Azure Government / GCC High',
      'Microsoft Azure & M365',
      'Amazon Web Services',
      'Hybrid cloud design',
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

export const FOOTER_TEXT = 'Gregory Snow — Enterprise IT Solutions Architect · San Diego, California';

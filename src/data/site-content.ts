/**
 * Default site copy. Every section can be overridden from the admin
 * portal (/admin/content) — values saved there are stored in Supabase
 * and shallow-merged over these defaults, so anything not edited yet
 * falls back to what's written here.
 */

export const SITE_CONTENT = {
  hero: {
    eyebrow: "Kampala, Uganda · Innovation for Community Impact",
    line1: "Research",
    line2: "Code Respond",
    line3: "",
    positioning:
      "A nonprofit research and technology studio in Kampala — building ethical digital solutions with the communities they serve.",
    subline:
      "We combine rigorous social research with innovative technology to tackle Uganda's most pressing community challenges through ethical, data-driven digital solutions.",
    primaryLabel: "Partner with us",
    primaryHref: "/partner",
    secondaryLabel: "Our approach",
    secondaryHref: "/pillars",
    imageUrl: "/photos/band.jpg",
  },

  banner: {
    imageUrl: "/photos/rcr-hero.jpg",
    line1: "Community research.",
    line2: "Open technology.",
    line3: "Local impact.",
  },

  impact: {
    stats: [
      { value: "5+", label: "Research studies annually" },
      { value: "5+", label: "Tech prototypes per cycle" },
      { value: "200+", label: "Youth trained" },
      { value: "8+", label: "Research outputs" },
    ],
  },

  whatWeDo: {
    heading: "What we do",
    subheading:
      "We support communities through research, education, and open technology — turning lived experience into lasting change.",
    cards: [
      {
        title: "Research & Development",
        desc: "We identify community needs, conduct rigorous studies, and develop ethical tech solutions.",
        photoUrl: "/photos/card1.jpg",
      },
      {
        title: "Education & Mentorship",
        desc: "We empower the next generation through hands-on training, bootcamps, and mentorship.",
        photoUrl: "/photos/rcr-education.jpg",
      },
      {
        title: "Dissemination & Outreach",
        desc: "We share knowledge through publications, open-source contributions, and partnerships.",
        photoUrl: "/photos/rcr-outreach.jpg",
      },
    ],
  },

  trust: {
    heading: "Why our community trusts RCR",
  },

  problems: {
    eyebrow: "On the workbench",
    heading: "Problems we're solving right now",
    subheading:
      "Every 2026 bootcamp team worked on a real community problem, researched and validated before a line of code was written.",
    items: [
      {
        title: "Mobile money fraud",
        desc: "Mobile money fraud via WhatsApp account takeover — protecting users from social-engineering attacks on their wallets.",
        repo: "https://github.com/Research-Code-Resolve/Mobile-Money-Fraud-Through-Whatsapp-Account-Takeover-In-Kenya",
      },
      {
        title: "SRHR access for young women",
        desc: "Inaccessible sexual and reproductive health services for adolescent girls and young women.",
        repo: "https://github.com/Research-Code-Resolve/Inaccessible-SRHR-Services-For-Adolescent-Girls-and-Young-Women",
      },
      {
        title: "Mental health first aid",
        desc: "Absence of culturally appropriate mental health first aid resources for African communities.",
        repo: "https://github.com/Research-Code-Resolve/Absence-of-Culturally-Appropriate-Mental-Health-First-Aid-Resources",
      },
      {
        title: "Refugee language barriers",
        desc: "Language barriers preventing refugees from accessing essential services.",
        repo: "https://github.com/Research-Code-Resolve/Language-Barriers-Preventing-Refugees-From-Accessing-Services",
      },
      {
        title: "GBV survivor safety",
        desc: "Gender-based violence survivors cannot locate safe shelters in real time.",
        repo: "https://github.com/Research-Code-Resolve/GBV-Survivors-Cannot-Locate-Safe-Shelters-in-real-time",
      },
      {
        title: "Youth service referrals",
        desc: "Lack of real-time referral coordination for vulnerable youth services.",
        repo: "https://github.com/Research-Code-Resolve/Real-time-referral-coordination-for-vulnerable-youth-services",
      },
    ],
  },

  fellowsSection: {
    headingPrefix: "Meet our",
    headingAccent: "fellows",
    subheadingTemplate:
      "{count} builders from {countries} countries in the 2026 cohort — hover to meet a few of them.",
    linkLabel: "Meet the full cohort",
  },

  partners: {
    heading: "We work alongside",
    items: [
      { name: "Vital Minds Initiative", url: "", logoUrl: "", invert: false },
      {
        name: "SDC Startup School",
        url: "https://www.sdcstartupschool.com/",
        logoUrl: "/partners/sdc.png",
        invert: true,
      },
      {
        name: "The Amazon Leadership Initiative",
        url: "https://theali.org/",
        logoUrl: "/partners/theali.png",
        invert: false,
      },
    ],
  },

  joinCta: {
    heading: "The 2026 cohort is complete",
    body: "53 fellows from 14 countries completed twelve weeks of research, design, and code, building solutions to six real community problems. The 2027 cohort adds a Mobile Development (Flutter) track. Register your interest to be first in line.",
    primaryLabel: "Register your interest",
    secondaryLabel: "Meet the graduates",
    secondaryHref: "/academy#graduates",
  },

  footer: {
    blurb:
      "We merge rigorous social research with innovative technology to tackle Uganda's most pressing community challenges.",
    email: "info@researchcoderespond.org",
    location: "Kampala, Uganda",
    tagline: "Innovation for Community Impact.",
    watermark: "Research. Code. Respond.",
  },

  academy: {
    headerImageUrl: "/photos/rcr-hero.jpg",
    eyebrow: "Academy",
    heading: "Research Code Academy — Bootcamp 2026.",
    subheading:
      "A twelve-week, fully online program running June to August 2026. 700+ applications and 53 fellows selected from 14 countries. Every fellow chose one of three main tracks and completed Human-Centered Design research, which was compulsory for everyone.",
    applyLabel: "Meet the graduates",
    toolbarText: "RCR.ACADEMY / COHORT-2026 / COMPLETED",
    statusText: "COHORT COMPLETE",
    metrics: [
      { value: "12", unit: "WKS", label: "Bootcamp Duration", sub: "Fully online, June – August 2026" },
      { value: "700", unit: "+", label: "Applications", sub: "53 fellows selected from 14 countries" },
      { value: "03", unit: "TRK", label: "Main Tracks", sub: "Every fellow chose one" },
    ],
    progressLabel: "2026 COHORT",
    progressText: "53 fellows · 14 countries · 6 community problems",
    progressPercent: 100,
    tracks: [
      "Frontend Web Development (React)",
      "Backend Development",
      "Data for Social Good",
      "Human-Centered Design (compulsory)",
    ],
  },

  pillars: {
    headerImageUrl: "/photos/rcr-outreach.jpg",
    eyebrow: "The Three Pillars",
    heading: "One studio. Three load-bearing structures.",
    subheading:
      "We merge rigorous social research with innovative technology to tackle Uganda's most pressing community challenges. Every project passes through the same three structures.",
    items: [
      {
        title: "Research & Development",
        summary: "We identify community needs, conduct rigorous studies, and develop ethical tech solutions.",
      },
      {
        title: "Education & Mentorship",
        summary: "We empower the next generation through hands-on training, bootcamps, and mentorship.",
      },
      {
        title: "Dissemination & Outreach",
        summary: "We share knowledge through publications, open-source contributions, and partnerships.",
      },
    ],
    rndIntro: "Six stages, in sequence. Nothing skips a step.",
    rndSteps: [
      { label: "Problem Identification", desc: "Field immersion with communities to surface real, lived constraints — not assumed ones." },
      { label: "Feasibility Studies", desc: "Technical, economic, and infrastructural viability mapped against local conditions." },
      { label: "Community Validation", desc: "Prototypes stress-tested by the people the system is built to serve." },
      { label: "Dataset Creation", desc: "Local, representative, ethically-sourced datasets built where none existed." },
      { label: "Solution Development", desc: "Open, maintainable engineering shipped with the community, not to it." },
      { label: "Impact Assessment", desc: "Longitudinal measurement of outcomes fed back into the research loop." },
    ],
    eduIntro: "How we train, and how the 2026 Innovation Bootcamp is run.",
    eduItems: [
      { title: "Curriculum Mechanics", desc: "Project-first modules sequenced from computational fundamentals through applied systems, tuned to regional industry demand." },
      { title: "Practical Training Frameworks", desc: "Every learner ships production artifacts: live repositories, deployed services, and datasets reviewed in the open." },
      { title: "Structured Mentorship Protocols", desc: "1:4 mentor ratios, weekly technical reviews, and career pathing anchored by the 2026 Innovation Bootcamp cohort." },
    ],
    outreachIntro: "How our work leaves the studio — open by default.",
    outreachItems: [
      { title: "Open Source Pathways", desc: "Core studio infrastructure released under permissive licences with public roadmaps and contributor onboarding.", tag: "$ git clone rcr/core" },
      { title: "Publications", desc: "Peer-reviewed research and accessible technical writing documenting methods, datasets, and failures honestly.", tag: "$ rcr publish --open" },
      { title: "Regional Policy Influence", desc: "Evidence briefs and advisory vectors shaping East African technology governance and data sovereignty law.", tag: "$ rcr policy --region=EA" },
    ],
  },

  team: {
    headerImageUrl: "/photos/band.jpg",
    eyebrow: "Team & Values",
    heading: "The people, and what they refuse to compromise.",
    subheading:
      "The humans in Kampala holding the studio to its five values.",
    mission:
      "To merge social research and technology in identifying and addressing pressing community challenges, creating ethical digital solutions that drive sustainable social impact.",
    vision:
      "A future where ethical, research-driven technologies transform communities and empower generations.",
    valuesLabel: "Our values",
    membersLabel: "The team",
    values: [
      { code: "V.01", title: "Build on Proof", desc: "No system ships on assumption. Feasibility studies, validated datasets, and measured impact precede every line of production code." },
      { code: "V.02", title: "Build with Community", desc: "The people a system serves are its first reviewers, not its last." },
      { code: "V.03", title: "Build with Integrity", desc: "Ethical data practice, honest reporting of failures, transparent funding." },
      { code: "V.04", title: "Build to Empower", desc: "Every project transfers capability outward — skills, tools, and ownership stay local." },
      { code: "V.05", title: "Build on Open Knowledge", desc: "Research, code, and datasets published in the open by default. Black boxes end here — knowledge compounds when it is shared, cited, forked, and improved by the region it serves." },
    ],
    members: [
      { name: "Julian Zaabu Kayikayi", role: "Co-founder & Lead Researcher", initials: "JK", photoUrl: "" },
      { name: "Kevin Ziyada Aseru", role: "Co-founder & Lead Technologist", initials: "KA", photoUrl: "" },
      { name: "Suzan Ayikoru", role: "Dissemination & Outreach Lead", initials: "SA", photoUrl: "" },
      { name: "Elizabeth Saidi", role: "Education & Mentorship Lead", initials: "ES", photoUrl: "" },
    ],
    contributors: {
      label: "Thank you to our 2026 contributors",
      names: [
        "Mercy Ogero (Education & Mentorship Lead)",
        "Maria Gonzaga Nnabakka (Education & Mentorship Lead)",
      ],
    },
  },

  partnership: {
    headerImageUrl: "/photos/rcr-education.jpg",
    eyebrow: "Partner with us",
    heading: "Fund work that stays in the region.",
    subheading:
      "Four modular tiers. Every shilling is accounted for in the open — our transparency reports publish where partner capital goes.",
    tiers: [
      {
        name: "Bronze", code: "T.01", amount: "$10", cadence: "/ month",
        desc: "Keep a learner connected — data bundles and platform access.",
        features: ["Named in the annual transparency report", "Quarterly research digest", "Community Discord access"],
        popular: false,
      },
      {
        name: "Silver", code: "T.02", amount: "$50", cadence: "/ month",
        desc: "Sponsor a bootcamp seat's tooling, cloud credits, and materials.",
        features: ["Everything in Bronze", "Logo on the Academy cohort page", "Early access to published datasets", "Invitations to demo days"],
        popular: true,
      },
      {
        name: "Gold", code: "T.03", amount: "$150", cadence: "/ month",
        desc: "Underwrite a full women-in-tech scholarship each cohort.",
        features: ["Everything in Silver", "Named scholarship attribution", "Direct hiring pipeline to graduates", "Co-branded research briefs"],
        popular: false,
      },
      {
        name: "Platinum", code: "T.04", amount: "Custom", cadence: "partnership",
        desc: "Institutional alliances — research programs, policy work, infrastructure.",
        features: ["Everything in Gold", "Joint research & publication programs", "Advisory seat on studio roadmap", "Regional deployment partnerships"],
        popular: false,
      },
    ],
    callout:
      "You don't need to give $150. You can give $10... In-kind support, mentorship time, software licences, or cloud credits are equally welcome.",
  },

  events: {
    headerImageUrl: "/photos/band.jpg",
    eyebrow: "Gatherings",
    heading: "Where the work meets people",
    subheading:
      "Hackathons, demo days, research workshops, and community showcases — a look back at moments from the studio and the Academy.",
    upcomingHeading: "Coming up",
    upcomingSubheading:
      "Register and the meeting invite lands in your inbox before the event.",
    // slug is the registration key — keep it stable once people have registered.
    // No upcoming events right now. The 2026 Demo Day (29 Aug 2026) has passed;
    // add it to `list` once its outcome is confirmed.
    upcoming: [] as {
      slug: string;
      dateISO: string;
      title: string;
      category: string;
      location: string;
      blurb: string;
    }[],
    pastHeading: "Past events",
    // Newest first. Each entry is one moment on the timeline.
    list: [
      {
        date: "August 2026",
        year: "2026",
        title: "RCA Bootcamp 2026 — Demo Day",
        category: "Academy",
        location: "Online",
        blurb:
          "The 2026 cohort closed twelve weeks of research, design, and code by presenting their solutions to six real community problems.",
        photoUrl: "/photos/rcr-hero.jpg",
        href: "",
      },
      {
        date: "June 2026",
        year: "2026",
        title: "Research Code Academy — Cohort 2026 Kickoff",
        category: "Academy",
        location: "Online · Kampala",
        blurb:
          "Fifty-three fellows from fourteen countries opened twelve weeks of research, design, and code — meeting their tracks, mentors, and the six community problems they'd spend the cohort solving.",
        photoUrl: "/photos/card1.jpg",
        href: "/academy",
      },
      {
        date: "February 2026",
        year: "2026",
        title: "Community Research Workshop",
        category: "Research",
        location: "Kampala, Uganda",
        blurb:
          "A working session with community partners to surface real, lived constraints — the field immersion that every RCR project starts from.",
        photoUrl: "/photos/rcr-education.jpg",
        href: "",
      },
      {
        date: "November 2025",
        year: "2025",
        title: "Open-Source Build Weekend",
        category: "Outreach",
        location: "Kampala, Uganda",
        blurb:
          "Two days of building in the open — contributors shipped to studio repositories and datasets, with onboarding for first-time open-source developers.",
        photoUrl: "/photos/rcr-outreach.jpg",
        href: "",
      },
      {
        date: "August 2025",
        year: "2025",
        title: "Mentorship & Careers Meetup",
        category: "Education",
        location: "Kampala, Uganda",
        blurb:
          "Fellows, alumni, and mentors gathered for technical reviews and career pathing — the structured mentorship that anchors the Academy.",
        photoUrl: "/photos/rcr-hero.jpg",
        href: "",
      },
    ],
  },
  bootcamp: {
    // One shared link for every "Register your interest" button on the site.
    interestUrl: "https://forms.gle/fY1WayMA9Gu1B4Pc9",
    eyebrow: "2027 bootcamp",
    heading: "Join the 2027 bootcamp",
    subheading:
      "The Research Code Academy Bootcamp runs online in 2027. Tell us how you want to take part.",
    waysLabel: "Five ways to get involved",
    ways: [
      { title: "Participant", desc: "Join as a fellow and build a solution to a real community problem." },
      { title: "Mentor", desc: "Guide fellows through research, design and code, including remotely." },
      { title: "Facilitator", desc: "Lead sessions and support fellows through the bootcamp." },
      { title: "Volunteer", desc: "Help run the bootcamp, from logistics to community outreach." },
      { title: "Partner", desc: "Support the bootcamp as an organisation, through funding, tools or placements." },
    ],
    tracksLabel: "2027 tracks",
    tracks: [
      "Frontend (React)",
      "Backend (Django)",
      "Mobile Development (Flutter)",
      "Data for Social Good",
    ],
    buttonLabel: "Register your interest",
    partnerButtonLabel: "Register as a mentor, facilitator or partner",
  },

  programmes: {
    eyebrow: "Programmes",
    heading: "What we're building",
    subheading: "Products and research the studio is working on, in the open.",
    items: [
      {
        label: "Programme 01 — In development",
        title: "Unmuted",
        desc: "An NLP-powered platform for documenting workplace sexism, built on a zero-data-retention design.",
        linkLabel: "",
        href: "",
      },
      {
        label: "Programme 02 — Open source · In development",
        title: "VSLA Ledger",
        desc: "An open-source, offline-first Flutter app with USSD access for village savings and loan associations.",
        linkLabel: "View on GitHub",
        href: "https://github.com/lucy-kevin/VSLA-Ledger",
      },
      {
        label: "Programme 03 — Early research",
        title: "Household cooking fuel",
        desc: "Early research into what drives Ugandan households to choose charcoal or firewood.",
        linkLabel: "",
        href: "",
      },
    ],
  },

  recognition: {
    eyebrow: "Talks & recognition",
    heading: "Sharing the work",
    subheading: "Talks and honours from the studio's co-founders.",
    talks: [
      {
        title: "droidcon Uganda 2026",
        desc: "Co-founders Kevin Ziyada Aseru and Julian Zaabu Kayikayi presented on open-source, local-first mobile apps.",
        images: [
          "/talks/droidcon-2026-1.jpg",
          "/talks/droidcon-2026-2.jpg",
          "/talks/droidcon-2026-3.jpg",
        ],
      },
      {
        title: "IndabaX DRC 2026",
        desc: "Kevin Ziyada Aseru presented “Teaching Machines to Hear African Languages” on Luganda speech recognition, online, on 26 November 2026.",
        images: [
          "/talks/indabax-2026-slide.jpg",
          "/talks/indabax-2026-gap-slide.jpg",
          "/talks/indabax-2026-schedule.jpg",
        ],
      },
    ],
  },

  moments: {
    eyebrow: "Bootcamp 2026 · In pictures",
    heading: "Moments from the bootcamp",
    subheading:
      "Live check-ins, Demo Day and the results session. Twelve weeks, fully online, with fellows from 14 countries.",
    items: [
      {
        src: "/moments/demo-day-valecare.jpg",
        alt: "The ValeCare home screen, an app giving access to sexual and reproductive health information and services.",
        tag: "Demo Day · August 2026",
        caption: "A prototype shown on Demo Day: ValeCare, an app for sexual and reproductive health information and services.",
      },
      {
        src: "/moments/check-in-word-cloud.jpg",
        alt: "A live word cloud answering: In one word, what should every community-first innovation have? Answers include community base, usability, data, research and reliability.",
        tag: "Mid-month check-in · 11 July 2026",
        caption: "In one word, what should every community-first innovation have? Fellows answered live.",
      },
      {
        src: "/moments/check-in-case-study.jpg",
        alt: "Slide: Responsible research and community-centred technology design. Case study: Intimate Partner Violence during COVID-19 in Uganda, presented to the Research Code Academy Bootcamp 2026.",
        tag: "Mid-month check-in · 11 July 2026",
        caption: "A case study on intimate partner violence during COVID-19 in Uganda, on responsible, community-centred technology design.",
      },
      {
        src: "/moments/check-in-title.jpg",
        alt: "Title slide: Listening and Building for Our Communities, a mid-month check-in session of the Research Code Academy Bootcamp 2026.",
        tag: "Mid-month check-in · 11 July 2026",
        caption: "Listening and Building for Our Communities: what did the community actually tell us?",
      },
      {
        src: "/moments/results-feedback.jpg",
        alt: "Research Code Academy Results and Feedback slide, with the logos of Vital Minds Initiative UG, The Amazon Leadership Initiative and SDC Startup School.",
        tag: "Results & feedback",
        caption: "Closing the cohort, with thanks to Vital Minds Initiative UG, The Amazon Leadership Initiative and SDC Startup School.",
      },
    ],
  },

  partnerHelp: {
    eyebrow: "Get involved",
    heading: "How you can help",
    subheading:
      "Every RCR staff member is a part-time volunteer. Here is how organisations can help the work continue.",
    items: [
      {
        title: "Fund facilitators",
        desc: "Funding to pay facilitators is our biggest need.",
      },
      {
        title: "Mentor or guest-teach",
        desc: "Researchers and engineers can run sessions for the bootcamp, including remotely.",
      },
      {
        title: "Data, compute and tools",
        desc: "Support for datasets, cloud credits or tooling.",
      },
      {
        title: "Placements",
        desc: "Internships or projects for bootcamp graduates.",
      },
    ],
    ctaLabel: "Talk to us about partnering",
    ctaHref: "/contact",
  },

  graduates: {
    eyebrow: "Bootcamp 2026 · Graduates",
    heading: "Our graduates",
    subheading:
      "Fellows who completed the 2026 bootcamp, and the community problem they worked on.",
    resultsLine:
      "700+ applications · 53 fellows selected from 14 countries · 12 weeks, fully online",
    countLine:
      "24 graduates: 11 in Data for Social Good, 9 in Frontend Web Development and 4 in Backend Development.",
    teaserLinkLabel: "Meet the graduates",
    teaserHref: "/academy#graduates",
  },
};

export type SiteContent = typeof SITE_CONTENT;
export type SectionKey = keyof SiteContent;

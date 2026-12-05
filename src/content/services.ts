import type { ServiceSlug } from "@/config/site";

/**
 * Long-form content for each indexable service page.
 *
 * Every entry targets one primary keyword plus related terms, reads in plain
 * sentences, and carries its own FAQ block, outcome list and internal links.
 * Numbers, client names and results are deliberately absent — anything we
 * cannot verify stays out of the copy. See TODO(content) notes where a real
 * figure belongs.
 */

export type ServiceContent = {
  slug: ServiceSlug;
  /** H1 — one per page. */
  h1: string;
  /** Rendered as `${metaTitle} · Kodeara`, so keep this under 48 characters. */
  metaTitle: string;
  metaDescription: string;
  /** Short lede shown under the H1. */
  intro: string;
  /** Two or three body paragraphs of genuine explanation. */
  overview: string[];
  /** "What you get" — each becomes an h3. */
  deliverables: { title: string; body: string }[];
  /** Concrete, checkable outcomes. */
  outcomes: string[];
  faqs: { q: string; a: string }[];
  /** Slugs of related services, rendered as internal links. */
  related: ServiceSlug[];
};

export const SERVICE_CONTENT: Record<ServiceSlug, ServiceContent> = {
  "website-development": {
    slug: "website-development",
    h1: "Websites built to carry traffic and convert it.",
    metaTitle: "Website Development in Gujarat",
    metaDescription:
      "Website development company in Gujarat building fast, mobile-first sites and storefronts that rank, load quickly and turn visitors into enquiries.",
    intro:
      "A website is the first thing a customer checks and the last thing most teams maintain. We build sites that load quickly on a phone, say what you do in one screen, and make it obvious how to contact you.",
    overview: [
      "Most business websites in Gujarat are built once and then left alone. They load slowly on mobile data, bury the phone number in a footer, and rank for nothing anyone searches. We start from the other direction: what a visitor needs in the first three seconds, and which single action you want them to take.",
      "Every site we ship runs on Next.js with a proper content model, so you can add services, pages or products without calling a developer. Images are sized and served correctly, headings are structured for search engines, and the layout is tested on the phones your customers actually own — not just a desktop browser.",
      "We also handle the parts that quietly decide whether a website pays for itself: page speed, mobile layout, on-page SEO, analytics, and an enquiry form that lands in your inbox instead of a spam folder. If you already have a site, we can rebuild it in stages rather than throwing everything away.",
    ],
    deliverables: [
      {
        title: "Marketing sites",
        body: "Multi-page sites for service businesses, clinics, manufacturers and consultants — written and structured around the services you sell.",
      },
      {
        title: "E-commerce storefronts",
        body: "Product catalogues, cart and payments, connected to an admin dashboard you control and can update without a developer.",
      },
      {
        title: "Performance and SEO",
        body: "Core Web Vitals, structured data, sitemaps and on-page optimisation set up from the first commit, not patched in later.",
      },
      {
        title: "Content you can edit",
        body: "Text, images and page structure in a form a non-technical team member can manage safely, with previews before publishing.",
      },
    ],
    outcomes: [
      "Loads in under three seconds on a normal mobile connection",
      "One clear enquiry path from every page",
      "Ranks for the services you actually sell",
      "Editable by your team without a developer",
    ],
    faqs: [
      {
        q: "How long does a website take to build?",
        a: "A focused marketing site usually runs two to four weeks from kickoff to launch. A storefront or a site with a custom content model takes longer, and we give you a dated plan before we start rather than a vague estimate.",
      },
      {
        q: "Do you work with businesses outside Gujarat?",
        a: "Yes. We are based in Godhra, Gujarat and work fully remotely, so we build for clients across India and abroad. Calls, reviews and handover all happen online, in your time zone where we can manage it.",
      },
      {
        q: "Will I be able to update the site myself?",
        a: "That is the default. Text, images, services and blog posts are editable through a simple admin area, and we walk your team through it during handover. Complex new features still come back to us, but routine changes do not.",
      },
      {
        q: "Do you handle hosting and domains?",
        a: "Yes. We set up hosting, domains, SSL and email so the site is live and secure on a platform you own. You keep the accounts, so you are never locked to us for access.",
      },
      {
        q: "Can you improve an existing website instead of rebuilding it?",
        a: "Often, yes. If the current site is fundamentally sound we improve speed, structure and content in stages. If the foundation is the problem, we say so plainly and quote a rebuild instead.",
      },
    ],
    related: ["software-development", "ai-automation", "graphic-design"],
  },

  "software-development": {
    slug: "software-development",
    h1: "Software that keeps working as the business grows.",
    metaTitle: "Software Development in Gujarat",
    metaDescription:
      "Software development company in Gujarat building web apps, dashboards and internal tools that scale without a rewrite, with typed code you own.",
    intro:
      "We build the software that runs inside a business — dashboards, internal tools and customer-facing web apps — designed for the load and the workflows you will have in two years, not just today.",
    overview: [
      "Most custom software fails for a boring reason: it was built for the problem as described on day one, then reality changed. We spend the first week on the model — who does what, what the data looks like, where the money moves — and only then write code against it.",
      "Our stack is deliberately ordinary: TypeScript end to end, a relational database, and deployment that any competent developer can pick up. That matters because the code is yours. You should be able to hire someone else to extend it without reverse-engineering a framework nobody uses.",
      "We work in weekly increments with something clickable each week, so you are reviewing real screens instead of reading status updates. When the project ends, you get the repository, the documentation and a handover session — not a dependency on us.",
    ],
    deliverables: [
      {
        title: "Web applications",
        body: "Customer portals, booking systems, marketplaces and SaaS products with authentication, roles and billing where they are needed.",
      },
      {
        title: "Internal tools and dashboards",
        body: "Replace the spreadsheet that three people fight over with a single system that tracks orders, stock, leads or projects correctly.",
      },
      {
        title: "Integrations and APIs",
        body: "Connect the tools you already use — payments, messaging, CRM, accounting — through a documented service layer instead of manual copy-paste.",
      },
      {
        title: "Documentation and handover",
        body: "Readable code, environment setup notes and a recorded walkthrough, so another team can maintain the work when you need them to.",
      },
    ],
    outcomes: [
      "One system instead of five spreadsheets",
      "Role-based access for staff, managers and clients",
      "Automated steps where a person used to copy data",
      "Code and infrastructure you fully own",
    ],
    faqs: [
      {
        q: "What kind of software do you build?",
        a: "Web applications, internal dashboards and API integrations. Typical projects are booking systems, order and inventory tools, customer portals and small SaaS products. We do not build mobile-native apps, but we do build the backend they would need.",
      },
      {
        q: "How do you price a software project?",
        a: "After a short discovery call we scope the first working version and quote it as a fixed sum. Anything beyond that scope is estimated separately, so you always know what a change costs before you approve it.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The repository, the database schema, the prompts and the infrastructure belong to you from the first commit. There is no proprietary layer you cannot inspect or take elsewhere.",
      },
      {
        q: "Can you take over a half-finished project?",
        a: "Usually. We review the existing code first and give you an honest assessment: how much is reusable, what needs rewriting, and what the risk is. Sometimes continuing is cheaper, sometimes it is not, and we tell you which.",
      },
      {
        q: "How do you handle security and data?",
        a: "Access is role-based, secrets stay out of the codebase, and sensitive fields are handled deliberately rather than by default. We can work within your existing cloud account and review setup if you have a security policy to follow.",
      },
    ],
    related: ["website-development", "ai-automation", "social-media-management"],
  },

  "ai-automation": {
    slug: "ai-automation",
    h1: "AI automation that takes work off your team.",
    metaTitle: "AI Automation Company in India",
    metaDescription:
      "AI automation agency in India building voice agents, chat automation and internal workflows that answer, qualify and follow up without adding headcount.",
    intro:
      "We build AI systems that do a specific, measurable job — answer a call, qualify a lead, chase a payment, route a request — and hand back to a person the moment the job needs one.",
    overview: [
      "AI is easy to demo and hard to run. A chatbot that answers a question is not the same as a system that books the appointment, updates the record and sends the reminder without being watched. We build the second kind, scoped to one workflow at a time.",
      "That usually means connecting three things: a language or voice model, your own knowledge and rules, and the systems you already run on. The model is the least interesting part. The value sits in the wiring — what the agent is allowed to promise, when it escalates, and where the outcome is written down.",
      "We start with a two-week pilot on one use case and one phone number or channel. You watch the transcripts and outcomes, and you decide whether to roll it out. If the numbers are not there, you keep the recordings and the findings and we stop.",
    ],
    deliverables: [
      {
        title: "Voice and chat agents",
        body: "Agents that answer enquiries, qualify callers, book appointments and hand over to a human with the full context attached.",
      },
      {
        title: "Workflow automation",
        body: "Document processing, data entry, report generation and follow-up sequences that currently consume hours of manual work.",
      },
      {
        title: "Knowledge and rules",
        body: "Your documents, pricing and policies turned into a source the agent can answer from — and a defined list of things it must never invent.",
      },
      {
        title: "Integration and monitoring",
        body: "Connections into your CRM, calendar and messaging tools, with logs, transcripts and QA so you can see exactly what ran.",
      },
    ],
    outcomes: [
      "Enquiries answered outside working hours",
      "Leads qualified before a person spends time on them",
      "Repetitive admin handled without new hires",
      "Every automated action logged and reviewable",
    ],
    faqs: [
      {
        q: "Where should a business start with AI automation?",
        a: "With the task that is frequent, repetitive and easy to judge. Missed calls, unanswered WhatsApp messages and manual data entry are the usual starting points, because you can measure the result in a week rather than a quarter.",
      },
      {
        q: "Will this replace my staff?",
        a: "In our experience it removes the repetitive part of a role, not the role. The agent handles the first response and the admin; your team handles the judgement, the relationship and the exceptions — which is where they were valuable anyway.",
      },
      {
        q: "How accurate is an AI agent in practice?",
        a: "Accuracy depends on scope and guardrails. A narrowly scoped agent working from your own documents does well; one asked to improvise across the whole business does not. We keep the scope tight and require a defined escalation path.",
      },
      {
        q: "What does a pilot cost and how long is it?",
        a: "A pilot is two weeks, one use case, one channel. We quote it as a fixed sum before starting so you can judge the value against a known cost. Roll-out pricing comes after you have seen the pilot results.",
      },
      {
        q: "Is our data used to train public models?",
        a: "No. We use providers on business terms that exclude training on your data, and where the workload is sensitive we can run on infrastructure you control. Consent, retention and redaction are configured per deployment.",
      },
    ],
    related: ["website-development", "software-development", "video-editing"],
  },

  "graphic-design": {
    slug: "graphic-design",
    h1: "Design that makes the product look as good as it runs.",
    metaTitle: "Graphic Design Services in Gujarat",
    metaDescription:
      "Graphic design company in Gujarat producing brand systems, ad creative and product visuals with one consistent spine across every channel.",
    intro:
      "Most small businesses collect a logo, a colour and fifty mismatched posts. We build a small, strict visual system, then apply it everywhere so the brand looks deliberate instead of assembled.",
    overview: [
      "Good design is mostly consistency. A customer sees your ad, your website and your invoice in the same week; if each one looks like a different company, trust leaks away quietly. Our work starts with a compact system — type, colour, spacing, a few rules — and then holds it steady.",
      "That means fewer one-off graphics and more reuse. Instead of designing every poster from scratch, we design a template that your team can fill in correctly. The result is faster output and a brand that still looks like itself six months later.",
      "We work in the tools your team already uses, and we hand over editable source files so nothing is trapped with us. If you need social templates, packaging, presentation decks or ad sets, they all come from the same spine.",
    ],
    deliverables: [
      {
        title: "Brand identity",
        body: "Logo refinement, colour, type and a short usage guide — enough for a small team to apply the brand correctly without a manual nobody reads.",
      },
      {
        title: "Ad and campaign creative",
        body: "Static and animated sets for Meta, Google and print, built as editable templates so new versions take minutes, not days.",
      },
      {
        title: "Product and packaging visuals",
        body: "Labels, boxes, mockups and catalogue imagery that match the physical product and the online listing.",
      },
      {
        title: "Templates your team can use",
        body: "Reusable files for posts, stories, proposals and decks, with the rules built in so output stays on-brand.",
      },
    ],
    outcomes: [
      "One visual system across every channel",
      "New creative produced in hours, not days",
      "Editable source files you keep",
      "A brand that reads consistently on mobile and in print",
    ],
    faqs: [
      {
        q: "Do you design from scratch or refine what we have?",
        a: "Either. If your existing identity is sound we tighten it and build the missing pieces. If it is holding you back we will say so, and quote a rebuild rather than layering new work on a weak foundation.",
      },
      {
        q: "Do we get the source files?",
        a: "Yes. Editable source files and exported assets are handed over at the end of the engagement. There is no licence that keeps your own brand hostage.",
      },
      {
        q: "Can you match our existing brand guidelines?",
        a: "Yes. If you have a guide, we follow it and flag anywhere it is ambiguous. If you do not, one of the first deliverables is a short guide that ends the guesswork.",
      },
      {
        q: "Do you also run the ads?",
        a: "We design the creative and can manage social posting and paid creative through our social media and video services. Media buying on your ad account stays either with you or with a specialist we work alongside.",
      },
      {
        q: "How many revision rounds are included?",
        a: "Two rounds per deliverable as standard, which is enough when the brief is clear. We spend time on the brief precisely so revisions stay small and cheap.",
      },
    ],
    related: ["video-editing", "social-media-management", "website-development"],
  },

  "video-editing": {
    slug: "video-editing",
    h1: "Video edited for retention, not just resolution.",
    metaTitle: "Video Editing Services in India",
    metaDescription:
      "Video editing services in India for short-form, product and brand video — cut for how people actually watch on a phone, from hook to last frame.",
    intro:
      "Anyone can export a 4K file. The work is in the first two seconds and the pacing after that. We cut short-form and product video around how people scroll, not around how the footage was shot.",
    overview: [
      "Most business video fails at the hook. The footage is fine, the message is right, but the first two seconds give a viewer no reason to stay. We build the edit backwards from that moment: what claim opens the video, what proof follows, and what the viewer should do at the end.",
      "For short-form we work in vertical, subtitle everything, and keep the pace tight enough to survive a phone on mute. For product and brand films we slow down and give the visuals room, but the same rule applies — every shot earns its place or it is cut.",
      "We also handle the unglamorous parts: consistent captions, correct audio levels, platform-specific crops and a naming system so your team can find the right export without messaging anybody.",
    ],
    deliverables: [
      {
        title: "Short-form video",
        body: "Reels, Shorts and TikTok edits cut vertically with burned-in captions, hook-first structure and platform-ready export settings.",
      },
      {
        title: "Product and brand video",
        body: "Clean product films, explainers and testimonial edits with colour correction, sound design and motion where it adds meaning.",
      },
      {
        title: "Repurposing",
        body: "Turn one long recording into a batch of short clips, each cut to stand on its own rather than dumped from a timeline.",
      },
      {
        title: "A repeatable system",
        body: "Caption styles, intro and outro, and file naming that stay consistent across every video your team publishes.",
      },
    ],
    outcomes: [
      "Hooks that hold attention past two seconds",
      "Captions and crops that suit the phone first",
      "One long video reused as many short ones",
      "Consistent style across every upload",
    ],
    faqs: [
      {
        q: "What footage should we send you?",
        a: "Whatever you can shoot — phone footage is fine if it is stable and lit. We will tell you clearly if the raw material will not hold up, and how to shoot it better next time rather than quietly editing around it.",
      },
      {
        q: "How long is the turnaround?",
        a: "Short-form clips are typically returned within a few working days of receiving footage. Longer product or brand edits depend on scope, and we give you a date when we quote.",
      },
      {
        q: "Do you write the script or just edit?",
        a: "Either. If you already have a message we sharpen it for the edit. If not, we write a short hook-to-close structure and you approve it before cutting begins.",
      },
      {
        q: "Do you add subtitles?",
        a: "Yes, on every short-form edit. Most people watch on mute, so captions are treated as part of the edit rather than an afterthought.",
      },
      {
        q: "Can you keep a consistent look across a series?",
        a: "That is the point of a system. Once your caption style, intro and pacing are set, every following video matches, whether we cut it or your team does.",
      },
    ],
    related: ["graphic-design", "social-media-management", "ai-automation"],
  },

  "social-media-management": {
    slug: "social-media-management",
    h1: "Social media that compounds into an audience you own.",
    metaTitle: "Social Media Management in India",
    metaDescription:
      "Social media management for small business in India — planning, posting, engagement and reporting focused on enquiries, not vanity follower counts.",
    intro:
      "Posting every day is not a strategy. We plan around what you sell, publish consistently, reply to people, and report on enquiries and reach instead of a follower number that never buys anything.",
    overview: [
      "Small businesses in India are sold either a daily-posting package or a follower-growth promise. Neither tends to produce customers. What works is narrower: a clear set of themes, a steady publishing rhythm, and content that answers the questions people already ask before they buy.",
      "We treat your profile as part of the sales process. The bio says what you do, the pinned posts answer the common objections, and every caption gives people a next step — a call, a message, a visit. Reach matters, but only in service of that.",
      "Reporting is deliberately plain. Once a month you see what was published, what was read, how many real enquiries came in, and what we will change next month. No dashboard you will never open.",
    ],
    deliverables: [
      {
        title: "Content planning",
        body: "A monthly calendar built around the services you sell, your seasons and the questions your customers actually ask.",
      },
      {
        title: "Publishing and captions",
        body: "Posts, carousels and short video published on schedule, written in your voice with a clear next step on each one.",
      },
      {
        title: "Community and replies",
        body: "Comments and direct messages answered promptly, with genuine enquiries passed to you and spam filtered out.",
      },
      {
        title: "Plain monthly reporting",
        body: "Reach, engagement and enquiries in one short summary, plus the two or three changes we will make next month and why.",
      },
    ],
    outcomes: [
      "A consistent publishing rhythm you can trust",
      "Profiles that answer questions before a sales call",
      "Enquiries counted and followed, not just likes",
      "A content library you keep and can reuse",
    ],
    faqs: [
      {
        q: "Which platforms do you manage?",
        a: "Instagram, Facebook, LinkedIn and YouTube are the main ones for Indian small businesses. We recommend two or three done properly rather than five done badly, and we tell you which to drop.",
      },
      {
        q: "Do you create the content too?",
        a: "Yes. Graphic design and video editing are in-house services, so posts, reels and carousels come from us rather than being stitched together from separate vendors.",
      },
      {
        q: "How do you measure whether it is working?",
        a: "We track enquiries, messages and profile actions — not just likes. If the numbers are flat after a fair trial, we say so and change the approach rather than sending a screenshot of reach.",
      },
      {
        q: "How often will you post?",
        a: "The right rhythm depends on your capacity to reply. Most accounts do well on three to five posts a week plus stories, and we would rather publish less and answer every message than flood a profile nobody monitors.",
      },
      {
        q: "Can you run our paid ads as well?",
        a: "We create the ad creative and can set up campaigns, but large media budgets are usually better handled with a specialist. We will tell you which side of that line suits your business.",
      },
    ],
    related: ["graphic-design", "video-editing", "website-development"],
  },
};

export const SERVICE_SLUGS = Object.keys(SERVICE_CONTENT) as ServiceSlug[];

/**
 * Site content and contact details.
 *
 * ⚠️  REPLACE BEFORE LAUNCH
 * `whatsapp.number` is a placeholder. Every "Chat on WhatsApp" button on the
 * site reads it, so updating this one value updates the whole site.
 */

export const WHATSAPP_NUMBER = "919876543210"; // TODO: real Kodeara number, digits only, with country code

export const WHATSAPP_MESSAGE =
  "Hi Kodeara, I found you on your website. I'd like to talk about a project.";

export function whatsappHref(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE = {
  name: "Kodeara",
  url: "https://kodeara.in",
  email: "hello@kodeara.in",
  instagram: "https://www.instagram.com/kodeara/",
  instagramHandle: "@kodeara",
  location: "Godhra, Gujarat",
  operatingNote: "We work remotely with clients across India.",
} as const;

export const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/ai-calling-agent", label: "AI calling" },
  { href: "/#approach", label: "How we work" },
  { href: "/team", label: "Team" },
] as const;

export type Service = {
  number: string;
  title: string;
  outcome: string;
  href?: string;
  linkLabel?: string;
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Websites & web apps",
    outcome:
      "A site or dashboard that opens in a couple of seconds on a mid-range phone, and pages your own staff can update without calling a developer.",
  },
  {
    number: "02",
    title: "AI calling agents",
    outcome:
      "A caller that picks up when you cannot, asks the questions you would ask, and books the appointment into your calendar.",
    href: "/ai-calling-agent",
    linkLabel: "How the calling agent works",
  },
  {
    number: "03",
    title: "WhatsApp Business automation",
    outcome:
      "Order updates, appointment reminders and catalogue replies sent automatically, with a person taking over when the conversation needs one.",
  },
  {
    number: "04",
    title: "AI integrations",
    outcome:
      "The tools you already use — Sheets, your CRM, billing, your website — connected so nobody retypes the same order twice.",
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  detail: string;
};

export const PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Talk",
    detail:
      "Message us on WhatsApp with what you are trying to fix. You get questions and a rough range, not a sales deck.",
  },
  {
    number: "02",
    title: "Plan",
    detail:
      "We send a written scope: pages, flows, timeline and a fixed price. One round of changes before anything is built.",
  },
  {
    number: "03",
    title: "Build",
    detail:
      "A staging link goes live in the first week and is updated as we go, so you are never waiting three months to see it.",
  },
  {
    number: "04",
    title: "Launch",
    detail:
      "Domain, code and accounts are handed to you, with a short walkthrough video. We stay on for 30 days after launch.",
  },
];

export type ApproachRow = {
  term: string;
  detail: string;
};

export const APPROACH: ApproachRow[] = [
  {
    term: "Timelines",
    detail:
      "A five-page business site usually takes three to four weeks. A calling agent takes two to three weeks once the call scripts are signed off.",
  },
  {
    term: "What you get",
    detail:
      "Design files, the source code, the domain, the hosting accounts and a walkthrough video. All of it is in your name from day one.",
  },
  {
    term: "How we charge",
    detail:
      "A fixed quote per project, half to start and half at launch. Changes outside the agreed scope are quoted separately, never billed hourly by surprise.",
  },
  {
    term: "Who you talk to",
    detail:
      "The person who writes the code is the person answering your messages. There is no account manager between you and the work.",
  },
];

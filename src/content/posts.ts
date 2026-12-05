/**
 * Blog posts — typed content layer.
 *
 * Posts are authored here as structured blocks and rendered server-side by
 * `components/blog/ArticleBody`, so every word is in the HTML on first paint.
 * This keeps the blog dependency-free (no MDX toolchain to maintain) while
 * still giving each post its own indexable route, metadata and JSON-LD.
 *
 * TODO(content): replace the starter posts with editorial once we have
 * published work. Nothing here claims a client result or a statistic.
 */

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** Rendered as `${metaTitle} · Kodeara`, so keep under 48 characters. */
  metaTitle: string;
  description: string;
  /** ISO date — fixed values, never generated at build time. */
  date: string;
  category: string;
  readingMinutes: number;
  keywords: string[];
  body: PostBlock[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

export const POSTS: Post[] = [
  {
    slug: "ai-calling-agent-for-business-india",
    title: "What an AI calling agent actually does for a business in India",
    metaTitle: "AI Calling Agent for Business in India",
    description:
      "A plain look at what an AI calling agent handles, what it should never be trusted with, and how to tell in two weeks whether it is worth keeping.",
    date: "2026-01-14",
    category: "AI automation",
    readingMinutes: 6,
    keywords: [
      "AI calling agent for business India",
      "AI voice agent India",
      "AI automation agency India",
    ],
    body: [
      {
        type: "p",
        text: "Most businesses lose calls before they lose customers. The call comes at 9pm, during a rush, or while the one person who answers is already on another line. An AI calling agent exists to cover exactly that gap — and nothing more glamorous than that.",
      },
      { type: "h2", text: "What it handles well" },
      {
        type: "p",
        text: "The strongest use cases are the ones with a clear question and a clear next step. Answering inbound calls, qualifying an enquiry against your own criteria, booking an appointment into a real calendar, and writing the outcome into your CRM. These are tasks where the agent can be measured: did the call get answered, was the slot booked, was the record written.",
      },
      { type: "h2", text: "What it should not be trusted with" },
      {
        type: "p",
        text: "Anywhere the price is negotiable, the policy is unusual, or the customer is upset, a person should be in the loop. A well-built agent knows its own edges. When a question falls outside what it knows, it says so and takes the next useful step: transfer the call, capture the details, or commit to a callback. It should never invent a price or a delivery date.",
      },
      {
        type: "quote",
        text: "The test is not whether the agent sounds human. The test is whether the call ends with the customer knowing what happens next.",
      },
      { type: "h2", text: "How to judge it in two weeks" },
      {
        type: "ul",
        items: [
          "Run one use case on one number, not five at once.",
          "Listen to the recordings yourself, not a summary.",
          "Check that bookings land in the calendar without a person retyping them.",
          "Read the transcripts for the calls that were escalated — those show the real gaps.",
        ],
      },
      {
        type: "p",
        text: "We build our own AI calling agent, and we start every engagement the same way: a two-week pilot against a single use case. If the calls are not good enough on your own data, you will know before you commit to anything longer.",
      },
    ],
    faqs: [
      {
        q: "Will customers know it is not a person?",
        a: "Many do not notice in the first thirty seconds, because the agent uses natural pauses and backchannels. Where disclosure is required, it states plainly at the start that it is an AI assistant.",
      },
      {
        q: "Can it call people who did not ask to be called?",
        a: "We do not build it that way by default. Outbound follow-ups run with consent capture and do-not-call scrubbing built into the flow, because a blocked number is a lost customer.",
      },
      {
        q: "Does it work in Gujarati and Hindi?",
        a: "It detects the caller's language and matches it, including code-switching between English, Hindi and Gujarati within the same sentence.",
      },
    ],
    related: [
      { label: "AI Calling Agent", href: "/products/ai-calling-agent" },
      { label: "AI automation service", href: "/services/ai-automation" },
      { label: "WhatsApp automation", href: "/products/whatsapp-automation" },
    ],
  },
  {
    slug: "whatsapp-automation-small-business",
    title: "WhatsApp automation for a small business: what to automate first",
    metaTitle: "WhatsApp Automation for Business",
    description:
      "Which WhatsApp messages to automate first, which to leave with a person, and how to set it up without annoying the customers you already have.",
    date: "2026-01-21",
    category: "AI automation",
    readingMinutes: 5,
    keywords: [
      "WhatsApp automation for business",
      "WhatsApp business API India",
      "social media management for small business India",
    ],
    body: [
      {
        type: "p",
        text: "For most small businesses in India, WhatsApp is where the real conversations happen — and where the real delays pile up. A customer asks a question, nobody replies for two hours, and the enquiry cools. Automating the routine part fixes most of that without hiring anyone.",
      },
      { type: "h2", text: "Start with the messages you already send" },
      {
        type: "p",
        text: "The first flows to automate are rarely clever. They are the ones you type fifty times a week: order confirmations, dispatch updates, appointment reminders, and the first reply to a new enquiry. If a message is the same every time with one or two details changed, it belongs on rails.",
      },
      { type: "h2", text: "Leave the judgement calls to people" },
      {
        type: "p",
        text: "Complaints, negotiations, and anything emotionally loaded should reach a person quickly. The goal is not to hide behind a bot; it is to clear the routine work so the human answers are fast when they matter. A clean handover, with the whole history attached, is worth more than a clever reply that guesses wrong.",
      },
      { type: "h2", text: "Do it on the official API" },
      {
        type: "p",
        text: "Unofficial workarounds get numbers banned, and a banned number is a business problem, not a technical one. We build on the official WhatsApp Business platform, respect the template rules, and honour opt-outs everywhere they apply.",
      },
      {
        type: "ul",
        items: [
          "Automate: confirmations, reminders, status updates, first replies.",
          "Keep human: complaints, pricing discussions, anything unusual.",
          "Never: message people who did not opt in.",
        ],
      },
      {
        type: "p",
        text: "A single flow — order updates or appointment reminders — can usually be live within a week once the templates are approved. That is the honest place to start, and it is where we start with our own WhatsApp automation product.",
      },
    ],
    faqs: [
      {
        q: "Is this the official WhatsApp Business API?",
        a: "Yes. We build on the official platform so your number keeps its verification and stays within WhatsApp's rules.",
      },
      {
        q: "Can it work with our AI calling agent?",
        a: "That is the common setup. A call is booked by the voice agent, and the confirmation and reminder arrive on WhatsApp from the same data.",
      },
      {
        q: "What do you need from us to start?",
        a: "Access to your WhatsApp Business account, the messages you send most often, and the systems that hold the data — orders, bookings or tickets.",
      },
    ],
    related: [
      { label: "WhatsApp Automation", href: "/products/whatsapp-automation" },
      { label: "AI automation service", href: "/services/ai-automation" },
      { label: "Social media management", href: "/services/social-media-management" },
    ],
  },
  {
    slug: "choosing-website-development-company-gujarat",
    title: "Choosing a website development company in Gujarat",
    metaTitle: "Choosing a Website Development Company",
    description:
      "Questions worth asking before you hire a website or software team in Gujarat — about speed, ownership, handover and what happens after launch.",
    date: "2026-01-28",
    category: "Build",
    readingMinutes: 6,
    keywords: [
      "website development company in Gujarat",
      "software development company Gujarat",
      "web development Godhra",
    ],
    body: [
      {
        type: "p",
        text: "Every agency will tell you they build fast, modern websites. Very few will tell you what happens the month after launch, who owns the code, or how you get out if things go wrong. Those are the questions that decide whether a website becomes an asset or a liability.",
      },
      { type: "h2", text: "Ask who owns the code" },
      {
        type: "p",
        text: "If the answer is not \"you do\", stop there. You should receive the repository, the hosting accounts and a written handover. A website you cannot move or maintain without the agency is not really yours.",
      },
      { type: "h2", text: "Ask about speed as an outcome, not a feature" },
      {
        type: "p",
        text: "A site that takes six seconds to load on a mid-range phone loses customers before it renders. Ask for real numbers on a real page: load time, layout stability, and how it behaves on a slow connection. Good engineering shows up here first.",
      },
      { type: "h2", text: "Ask about SEO honestly" },
      {
        type: "p",
        text: "Anyone promising a first-page ranking for a competitive term is guessing. What a competent team will commit to is the technical foundation: clean semantic markup, correct metadata, a sitemap, fast pages and content that actually answers what people search for. Ranking is an outcome of that plus time and links, not a button.",
      },
      { type: "h2", text: "Ask about the work beyond the homepage" },
      {
        type: "ul",
        items: [
          "Who writes and edits the content, and is it included in the price?",
          "What happens when you need a new page in six months?",
          "How is the site monitored, and who fixes it at 11pm?",
          "Is there a written scope with a fixed price for the first version?",
        ],
      },
      {
        type: "p",
        text: "We build websites and software from Gujarat for clients across India and abroad, fully remotely. Every engagement starts with a written scope, a fixed price for the first working version, weekly builds you can click, and a handover where you keep everything. If that is the standard you want, we are easy to talk to.",
      },
    ],
    faqs: [
      {
        q: "Do you work with businesses outside Gujarat?",
        a: "Yes. We are based in Godhra, Gujarat and work fully remotely with clients across India and abroad, scheduling calls in your time zone where we can.",
      },
      {
        q: "How much does a website cost?",
        a: "It depends on scope, so we do not publish a price list. After a short discovery call you get a written scope and a fixed price for the first working version.",
      },
      {
        q: "Will we own the code?",
        a: "Yes. You receive the repository, the accounts and a written handover. Nothing about your website is locked to us.",
      },
    ],
    related: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Software Development", href: "/services/software-development" },
      { label: "Contact us", href: "/contact" },
    ],
  },
];

export const POST_SLUGS = POSTS.map((post) => post.slug);

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

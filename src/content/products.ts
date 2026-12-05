import type { ProductSlug } from "@/config/site";

/**
 * Long-form content for the two products Kodeara runs itself.
 *
 * Feature lists stay honest: every item is a capability of the product, not a
 * claimed result. Metrics are omitted on purpose — no pricing, no "clients
 * save X%" line goes in until we have data we can stand behind.
 * TODO(content): add verified case studies and any real performance figures.
 */

/** Icon keys resolved to inline SVG components in the product pages. */
export type ProductIconKey =
  | "phone"
  | "bot"
  | "workflow"
  | "database"
  | "shield"
  | "clock"
  | "messages"
  | "bell"
  | "calendar"
  | "users"
  | "trending"
  | "globe";

export type ProductContent = {
  slug: ProductSlug;
  name: string;
  /** H1 — one per page. */
  h1: string;
  /** Rendered as `${metaTitle} · Kodeara`, so keep this under 48 characters. */
  metaTitle: string;
  metaDescription: string;
  intro: string;
  overview: string[];
  features: { icon: ProductIconKey; title: string; body: string }[];
  useCases: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  /** Internal links to related products and services. */
  related: { label: string; href: string }[];
};

export const PRODUCT_CONTENT: Record<ProductSlug, ProductContent> = {
  "ai-calling-agent": {
    slug: "ai-calling-agent",
    name: "AI Calling Agent",
    h1: "An AI calling agent that answers, qualifies and follows up.",
    metaTitle: "AI Calling Agent for Business",
    metaDescription:
      "A custom AI calling agent for business in India that answers every call, qualifies the lead, books the appointment and writes the outcome into your CRM.",
    intro:
      "A voice agent that picks up every call, speaks your customer's language, and finishes the job — booking the slot, updating the record and flagging the calls that need a person.",
    overview: [
      "Missed calls are the cheapest revenue a business loses. They arrive after closing, during a rush, or while the one person who answers is already on another line. An AI calling agent covers that gap without turning your customers into a phone tree.",
      "It is not a scripted IVR. The agent listens, handles interruptions, and answers from your own pricing, availability and policies. When a question falls outside what it knows, it says so and takes the next useful step: transfer the call, capture the details, or commit to a callback.",
      "We build it on production-grade speech and language models, wired into your calendar and CRM through a small, documented service layer. The prompts, configuration and data are yours, and you can hear sample calls on your own number before anything goes live.",
    ],
    features: [
      {
        icon: "phone",
        title: "Conversation, not a menu",
        body: "Handles interruptions, accents and mid-sentence changes in language. Callers talk normally; the agent keeps up.",
      },
      {
        icon: "calendar",
        title: "Books and confirms",
        body: "Reads your live calendar, offers real slots, and confirms the appointment while the caller is still on the line.",
      },
      {
        icon: "database",
        title: "Writes to your CRM",
        body: "Name, intent, outcome and the full transcript land in the system you already use, without anyone retyping them.",
      },
      {
        icon: "globe",
        title: "Speaks your customer's language",
        body: "Auto-detects the caller's language and matches their register — including code-switching between English, Hindi and Gujarati.",
      },
      {
        icon: "shield",
        title: "Guardrails by default",
        body: "Consent capture, recording disclosure and do-not-call scrubbing sit inside the call flow, not in a separate policy document.",
      },
      {
        icon: "trending",
        title: "Every call reviewable",
        body: "Recordings, transcripts, dispositions and QA flags in one place, so you can see exactly what the agent promised.",
      },
    ],
    useCases: [
      {
        title: "Clinics and service businesses",
        body: "Answer appointment requests after hours, book them into the calendar, and send a confirmation on WhatsApp.",
      },
      {
        title: "Real estate and high-ticket sales",
        body: "Qualify inbound enquiries against your own criteria and pass only the serious ones to a person.",
      },
      {
        title: "Order and delivery support",
        body: "Handle 'where is my order' and reschedule calls from your live data instead of tying up a support line.",
      },
      {
        title: "Follow-up campaigns",
        body: "Call back previous enquiries and lapsed customers with consent and suppression lists respected.",
      },
    ],
    faqs: [
      {
        q: "Will callers know it is not a person?",
        a: "Most do not notice in the first thirty seconds. The agent uses a natural voice model with real pauses and backchannels, and we tune it against recordings of your own team. Where disclosure is required, it states plainly that it is an AI assistant at the start of the call.",
      },
      {
        q: "What happens when it does not know the answer?",
        a: "It says so and takes the next useful action: transfer to a human, capture details and commit to a callback, or send a written follow-up. It is configured never to invent pricing, availability or policy.",
      },
      {
        q: "Can it make outbound calls too?",
        a: "Yes, for follow-ups, confirmations and reactivation campaigns, with consent and do-not-call scrubbing built in. We usually start with inbound because it is the cleanest way to measure whether it is working.",
      },
      {
        q: "How long does it take to go live?",
        a: "A two-week pilot covers one use case and one phone number: build, tune and review together. A production rollout depends on how many systems it needs to connect to, and we scope that before committing to a date.",
      },
      {
        q: "Who owns the agent?",
        a: "You do. The prompts, configuration, integration code and call data belong to you, and there is no per-seat licence that grows as you use it more.",
      },
    ],
    related: [
      { label: "WhatsApp Automation", href: "/products/whatsapp-automation" },
      { label: "AI automation service", href: "/services/ai-automation" },
      { label: "Software development", href: "/services/software-development" },
    ],
  },

  "whatsapp-automation": {
    slug: "whatsapp-automation",
    name: "WhatsApp Automation",
    h1: "WhatsApp automation that answers and keeps customers updated.",
    metaTitle: "WhatsApp Automation for Business",
    metaDescription:
      "WhatsApp automation for business in India — order updates, appointment reminders, quick replies and re-engagement that run without anyone typing them.",
    intro:
      "Your customers already live on WhatsApp. This puts the routine part of that conversation on rails — confirmations, reminders, status updates and first replies — so your team only handles the messages that need a person.",
    overview: [
      "For most Indian businesses, WhatsApp is where the real conversations happen and where the real delays pile up. A customer asks a question, nobody replies for two hours, and the enquiry cools. Automating the first reply and the routine updates fixes most of that without hiring anyone.",
      "The automation works from your own data: order numbers, appointment times, delivery status, support tickets. It sends the right message at the right moment, and a person steps in the moment the customer asks something the system cannot answer.",
      "Like our voice agent, it connects through a documented service layer into the tools you already use. Message templates respect WhatsApp's business rules, and opt-outs are honoured everywhere they apply — because a blocked number is a lost customer.",
    ],
    features: [
      {
        icon: "messages",
        title: "Instant first reply",
        body: "Every incoming message gets a useful response in seconds, at any hour, in the customer's language.",
      },
      {
        icon: "bell",
        title: "Order and delivery updates",
        body: "Confirmation, dispatch and delivery messages sent automatically from your order data instead of from memory.",
      },
      {
        icon: "calendar",
        title: "Appointment reminders",
        body: "Reminders and rescheduling that cut no-shows, with a one-tap option to move the slot.",
      },
      {
        icon: "bot",
        title: "Qualification and routing",
        body: "Ask the few questions that matter, then route the conversation to the right person with context attached.",
      },
      {
        icon: "users",
        title: "Human handover",
        body: "A clean switch to a real person mid-conversation, with the whole history preserved so nobody repeats themselves.",
      },
      {
        icon: "shield",
        title: "Consent and opt-outs",
        body: "Opt-in capture and opt-out handling built in, with message templates that follow WhatsApp's business policies.",
      },
    ],
    useCases: [
      {
        title: "Retail and D2C",
        body: "Order confirmations, dispatch updates and delivery messages that reduce 'where is my order' support load.",
      },
      {
        title: "Clinics and salons",
        body: "Booking confirmations and reminders, plus a reschedule option that keeps the calendar honest.",
      },
      {
        title: "Education and coaching",
        body: "Class reminders, fee follow-ups and answers to the repeat questions every new batch asks.",
      },
      {
        title: "Local services",
        body: "Capture the enquiry, collect the address and job details, and confirm the visit before a person is involved.",
      },
    ],
    faqs: [
      {
        q: "Is this the official WhatsApp Business API?",
        a: "Yes. We build on the official platform so your number keeps its blue verification and stays within WhatsApp's rules. Unofficial workarounds get numbers banned, which is a cost nobody needs.",
      },
      {
        q: "Will customers feel like they are talking to a bot?",
        a: "They will get a fast, correct answer to their question, which is usually what they want. The automation sends the routine updates and the first reply, and passes anything nuanced to a human quickly.",
      },
      {
        q: "Can it work alongside our AI calling agent?",
        a: "That is the common setup. A call is booked by the voice agent and the confirmation and reminder arrive on WhatsApp. Both read and write to the same CRM and calendar.",
      },
      {
        q: "What do you need from us to start?",
        a: "Access to your WhatsApp Business account, the messages you send most often, and the systems that hold the data — orders, bookings or tickets. We map the flows and show you the templates before switching anything on.",
      },
      {
        q: "How quickly can it be live?",
        a: "A single flow, such as order updates or reminders, can be live within a week once template approval is through. Approval times on the WhatsApp side are outside our control, and we factor that in when scheduling.",
      },
    ],
    related: [
      { label: "AI Calling Agent", href: "/products/ai-calling-agent" },
      { label: "AI automation service", href: "/services/ai-automation" },
      { label: "Software development", href: "/services/software-development" },
    ],
  },
};

export const PRODUCT_SLUGS = Object.keys(PRODUCT_CONTENT) as ProductSlug[];

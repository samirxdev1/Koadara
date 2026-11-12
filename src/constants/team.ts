/**
 * Team data — single source of truth.
 * Add new members here; the UI picks them up automatically.
 */
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  /** Two-line summary shown on the team card. */
  note: string;
  /** Optional pull quote, rendered under the note. */
  quote?: { text: string; by: string };
  /** Optional focus tags, rendered under the note when there is no quote. */
  focus?: string[];
  /** Relative path to the portrait in /public, e.g. "/team/team-kundan.jpg" */
  image?: string;
  links?: {
    linkedin?: string;
    github?: string;
    instagram?: string;
  };
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "samir-mansuri",
    name: "Samir Mansuri",
    role: "Founder",
    note:
      "Still writes the code and sits in every kickoff. Started Kodeara after years of building on someone else's roadmap.",
    quote: {
      text:
        "We ship the thing, not the deck. If it isn't running in production, it isn't done.",
      by: "Samir · founder note",
    },
    image: "/team/team-samir.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/samirxdev/",
      github: "https://github.com/samirxdev1/",
      instagram: "https://www.instagram.com/samirxdev/",
    },
  },
  
  {
    id: "mohammed-merchant",
    name: "Mohammed Merchant",
    role: "Co-Founder",
    note:
      "Leads positioning, launch narrative and go-to-market across everything the studio ships.",
    focus: ["Positioning", "Narrative", "Go-to-market", "Launches"],
    image: "/team/team-mohammed.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/mohammed-merchant-46585a37b/",
      github: "https://github.com/Mohammed-merchant",
    },
  },
  {
    id: "taha-anik",
    name: "Taha Anik",
    role: "Co-Founder",
    note:
      "Co-founder, working across delivery and day-to-day operations as the studio ships.",
    focus: ["Delivery", "Operations"],
    image: "/team/team-taha.jpg",
  },
];

/**
 * Team data — single source of truth for the team page.
 * `image` points at /public/team. When a photo is missing, the card renders a
 * clearly marked placeholder instead of a stock portrait.
 */
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image?: string;
  links?: {
    linkedin?: string;
    instagram?: string;
  };
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "samir-mansuri",
    name: "Samir Mansuri",
    role: "CEO & Founder",
    image: "/team/team-samir.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/samirxdev/",
      instagram: "https://www.instagram.com/samirxdev/",
    },
  },
  {
    id: "kundan-sharma",
    name: "Kundan Sharma",
    role: "Co-Founder",
    image: "/team/team-kundan.jpg",
  },
  {
    id: "mohammed-merchant",
    name: "Mohammed Merchant",
    role: "CMO & Co-Founder",
    image: "/team/team-mohammed.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/mohammed-merchant-46585a37b/",
    },
  },
  {
    id: "danish-rashidbhai",
    name: "Danish Rashidbhai",
    role: "Manager",
    // No photo supplied yet — the card shows a labelled placeholder.
  },
];

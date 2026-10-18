/**
 * Team data — single source of truth.
 * Add new members here; the UI picks them up automatically.
 */
export type TeamMember = {
  id: string;
  name: string;
  role: string;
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
    role: "CEO & Founder",
    image: "/team/team-samir.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/samirxdev/",
      github: "https://github.com/samirxdev1/",
      instagram: "https://www.instagram.com/samirxdev/",
    },
  },
  {
    id: "kundan-sharma",
    name: "Kundan Sharma",
    role: "Managing Director & Co-Founder",
    image: "/team/team-kundan.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/kundan-sharma-b7b811377/",
      github: "https://github.com/knd1204-sk",
    },
  },
  {
    id: "mohammed-merchant",
    name: "Mohammed Merchant",
    role: "CMO & Co-Founder",
    // No photo yet — TeamCard renders the "MM" initials placeholder
    links: {
      linkedin: "https://www.linkedin.com/in/mohammed-merchant-46585a37b/",
      github: "https://github.com/Mohammed-merchant",
    },
  },
  {
    id: "danish-rashidbhai",
    name: "Danish Rashidbhai",
    role: "Manager",
    image: "/team/team-daanish.jpg",
    // No social links — card will not render an icon row
  },
];

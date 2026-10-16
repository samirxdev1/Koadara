export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image?: string;
  bio?: string;
  links?: {
    linkedin?: string;
    github?: string;
    email?: string;
  };
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "samir-mansuri",
    name: "Samir Mansuri",
    role: "CEO & Founder",
    image: "",
    bio: "BCA student turned agency founder. Building web products since 9th standard. Obsessed with clean code, fast websites, and solving real problems for real people.",
    links: {
      github: "https://github.com/Samir720",
      linkedin: "",
      email: "hello@kodeara.in",
    },
  },
  {
    id: "co-founder-cto",
    name: "Team Member",
    role: "Co-founder & CTO",
    image: "",
    bio: "The architect behind Kodeara's technical stack. Passionate about scalable systems, developer experience, and building with intention.",
    links: {
      github: "",
      linkedin: "",
      email: "",
    },
  },
  {
    id: "manager",
    name: "Team Member",
    role: "Manager",
    image: "",
    bio: "Keeps the team aligned and the clients happy. Bridges strategy and execution with calm clarity and a sharp eye for detail.",
    links: {
      linkedin: "",
      email: "",
    },
  },
];

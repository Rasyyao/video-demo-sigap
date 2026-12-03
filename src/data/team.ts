export type Member = {
  name: string;
  /** TODO: fill in each member's role. */
  role: string;
  /** Optional photo in public/team/. Falls back to an initials avatar if missing. */
  photo: string;
};

/** TODO: replace with the team name from "[nama tim]" in the script. */
export const TEAM_NAME = "[nama tim]";

export const TEAM: Member[] = [
  { name: "Muhammad Zidan Fathurrahman", role: "[peran]", photo: "zidan.jpg" },
  { name: "Naufal Qathafa Rasya Hidayat", role: "[peran]", photo: "naufal.jpg" },
  { name: "Alfaridza Hamdani", role: "[peran]", photo: "alfaridza.jpg" },
  { name: "Shofi Yulloh Kamil", role: "[peran]", photo: "shofi.jpg" },
];

export const UNIVERSITY = "Telkom University";

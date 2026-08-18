export interface Specialization {
  id: string;
  category: string;
  items: string[];
}

export const specializations: Specialization[] = [
  {
    id: "office-tools",
    category: "Office Tools",
    items: ["MS Word", "MS Excel", "MS PowerPoint"],
  },
  {
    id: "diagramming",
    category: "Diagramming & Wireframing Tools",
    items: ["Draw.io", "Lucidchart", "Jira", "ClickUp", "Trello", "Slack", "Microsoft To Do"],
  },
  {
    id: "git-tools",
    category: "Git Tools",
    items: ["GitHub"],
  },
  {
    id: "meeting-tools",
    category: "Online Meeting Tools",
    items: ["Lark Meeting", "Zoom", "Google Meet", "Skype", "WhatsApp"],
  },
  {
    id: "soft-skills",
    category: "Core Competencies",
    items: [
      "Software troubleshooting & solving",
      "Strong client communication",
      "Interested in learning new technologies",
      "Able to work individually and within a team",
    ],
  },
];
export interface Language {
  id: string;
  name: string;
  reading: string;
  writing: string;
  speaking: string;
}

export const languages: Language[] = [
  {
    id: "bangla",
    name: "Bangla",
    reading: "High",
    writing: "High",
    speaking: "High",
  },
  {
    id: "english",
    name: "English",
    reading: "High",
    writing: "Medium",
    speaking: "Medium",
  },
];
export interface Education {
  id: string;
  icon: string;
  degree: string;
  major: string;
  institution: string;
  result: string;
  year: string;
}

export const education: Education[] = [
  {
    id: "bsc-cse",
    icon: "🎓",
    degree: "B.Sc. in Computer Science & Engineering",
    major: "Computer Science & Engineering",
    institution: "Bangladesh University of Business and Technology",
    result: "GPA 3.06/4.00",
    year: "2014",
  },
  {
    id: "hsc",
    icon: "🎓",
    degree: "HSC",
    major: "Science",
    institution: "Sherpur College, Bogra",
    result: "GPA 3.70/5.00",
    year: "2009",
  },
  {
    id: "ssc",
    icon: "🎓",
    degree: "SSC",
    major: "Science",
    institution: "Betuan Brilahiribari High School",
    result: "GPA 2.63/5.00",
    year: "2006",
  },
];
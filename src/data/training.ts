export interface Training {
  id: string;
  title: string;
  institute: string;
  location: string;
  duration: string;
}

export const trainings: Training[] = [
  {
    id: "doctor-patient",
    title: "Doctor and Patient Relationship (Project)",
    institute: "Bangladesh University of Business and Technology (BUBT)",
    location: "Mirpur, Bangladesh",
    duration: "6 Months, 2014",
  },
];
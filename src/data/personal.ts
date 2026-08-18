export interface PersonalDetail {
  id: string;
  label: string;
  value: string;
}

export const personalDetails: PersonalDetail[] = [
  { id: "father", label: "Father's Name", value: "Md. Saiful Islam" },
  { id: "mother", label: "Mother's Name", value: "Nasmin Islam" },
  { id: "dob", label: "Date of Birth", value: "August 20, 1989" },
  { id: "gender", label: "Gender", value: "Male" },
  { id: "marital", label: "Marital Status", value: "Married" },
  { id: "nationality", label: "Nationality", value: "Bangladeshi" },
  { id: "nid", label: "National ID No.", value: "18891028803625057" },
  { id: "present", label: "Present Address", value: "House-20, Road-16, Mirpur-11, Dhaka" },
  { id: "permanent", label: "Permanent Address", value: "Betuan, Bhangura, Pabna" },
  { id: "religion", label: "Religion", value: "Islam" },
  { id: "location", label: "Current Location", value: "Dhaka" },
];
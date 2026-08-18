export interface Reference {
  id: string;
  name: string;
  organization: string;
  designation: string;
  address: string;
  mobile: string;
  email: string;
  relation: string;
}

export const references: Reference[] = [
  {
    id: "ref1",
    name: "Md. Nazmul Huda",
    organization: "Nitol-Niloy Group",
    designation: "Sr. Software Engineer",
    address: "Nitol Annexed Building-1, Mirpur-10, Dhaka-1216",
    mobile: "01914252638",
    email: "nazmul.3026@gmail.com",
    relation: "Academic",
  },
  {
    id: "ref2",
    name: "Md. Golam Mortoza",
    organization: "Sky Soft Technology",
    designation: "CEO",
    address: "Rupayan Center (19th floor), 72 Mohakhali C/A, Dhaka-1212",
    mobile: "01818305392",
    email: "skysoft05@yahoo.com",
    relation: "Professional",
  },
];
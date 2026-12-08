export type PropertyDetailsData = {
  name: string;
  address: string;
  contact: string;
  type: string;
  totalUnits: number;
  occupiedUnits: number;
  added: string;
};

export type PropertyUnit = {
  number: string;
  occupants: number;
  tenant: string;
  initials: string;
  email: string;
};

export const propertyDetailsMock: PropertyDetailsData = {
  name: "The Willow Residences",
  address: "24 Willow Lane, Greenfield, CA 93927",
  contact: "+1 (555) 284-0196",
  type: "Multi-family residence",
  totalUnits: 12,
  occupiedUnits: 9,
  added: "October 12, 2025",
};

export const propertyUnitsMock: PropertyUnit[] = [
  {
    number: "A-204",
    occupants: 2,
    tenant: "Jordan Lee",
    initials: "JL",
    email: "jordan.lee@email.com",
  },
  {
    number: "A-204",
    occupants: 2,
    tenant: "Jordan Lee",
    initials: "JL",
    email: "jordan.lee@email.com",
  },
];

export type Address = {
  line1: string;
  line2?: string;
  cityStateZip: string;
  mapsUrl: string;
};

export type DayHours = {
  day: string;
  open: string;
  close: string;
  note?: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const site = {
  restaurantName: "Supermensch",
  tagline: "Jewish deli soul. San Francisco style.",
  shortPitch:
    "House-smoked meats. Stacked sandwiches. Killer cocktails. A modern Jewish American bar & restaurant with a bright-blue heart and a warm-sand soul.",
  address: {
    line1: "1234 Market Street",
    line2: undefined,
    cityStateZip: "San Francisco, CA 94102",
    mapsUrl: "https://maps.google.com/?q=Supermensch+San+Francisco",
  } satisfies Address,
  phone: "(415) 555-0199",
  email: "hello@supermenschsf.com",
  hours: {
    label: "Hours",
    weekly: [
      { day: "Mon–Thu", open: "11:00", close: "22:00" },
      { day: "Fri–Sat", open: "11:00", close: "23:00" },
      { day: "Sun", open: "11:00", close: "21:00" },
    ] as DayHours[],
    note: "Kitchen closes 30 minutes before close.",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ] satisfies SocialLink[],
  orderPickupUrl: "https://example.com/order-pickup",
  orderDeliveryUrl: "https://example.com/order-delivery",
  reservationUrl: "https://example.com/reservations",
  cateringEmail: "events@supermenschsf.com",
  posPlaceholder: "Square / Toast / other POS embed",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/reservations", label: "Reservations" },
  { href: "/catering", label: "Catering" },
  { href: "/about", label: "About" },
  { href: "/location", label: "Location" },
] as const;

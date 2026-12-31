export const site = {
  name: "StallCraft Designs",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://stallcraftdesigns.in",
  email: "contact@stallcraftdesigns.in",
  phones: [
    { label: "+91 82733 95819", href: "tel:+918273395819" },
    { label: "+91 76681 75123", href: "tel:+917668175123" },
  ],
  whatsapp: "https://wa.me/918750064794",
  instagram: "https://www.instagram.com/stallcraftdesigns",
  facebook: "https://www.facebook.com/share/1AZexmgig9/?mibextid=wwXIfr",
  address: ["Office No. 25, LGF-2, Rajhans Plaza Market", "Ahinsa Khand-1, Indirapuram", "Ghaziabad, Uttar Pradesh 201014"],
  map: "https://maps.google.com/maps?q=Rajhans%20Plaza%20Market%2C%20Ahinsa%20Khand%201%2C%20Indirapuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201014&hl=en&z=16&output=embed",
};

export const nav = [
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Clients", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

// Keys match the values the admin panel saves (including its "mezzaine" spelling).
export const workTypes = {
  customStand: "Custom stands",
  mezzaineStand: "Mezzanine stands",
  countryPavilion: "Country pavilions",
  interiorExterior: "Interior and exterior",
  other: "Other",
};

// `open` lists the open sides of the plot, front first.
export const stallTypes = [
  { key: "row", name: "Row stall", open: ["front"], note: "Neighbours on both sides, so visitors only see you head-on. Put the budget into the back wall and a lit fascia." },
  { key: "corner", name: "Corner stall", open: ["front", "right"], note: "Two aisles meet at your stall. Keep the corner itself clear and people will cut through it." },
  { key: "peninsula", name: "Peninsula stall", open: ["front", "right", "left"], note: "One solid wall for products and storage, with three sides to walk in from." },
  { key: "island", name: "Island stall", open: ["front", "right", "left", "back"], note: "Visible from everywhere, with no wall to lean on. This is where height, an arch or an upper deck earns its cost." },
];

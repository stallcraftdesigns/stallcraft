/**
 * What each kind of website content is called, where it is stored, which fields
 * it has and which layout in content-layouts.jsx suits it. ContentManager and the overview are both driven by this.
 *
 * `image` holds the size the API crops uploads to.
 * `keepsOldValue` marks fields the API ignores when they are sent empty.
 */
export const CONTENT_TYPES = {
  home: {
    title: "Home slides",
    one: "slide",
    endpoint: "home",
    layout: "slides",
    href: "/admin/home",
    name: (item) => item.title,
    emptyText: "Slides are the large pictures at the top of the home page.",
    image: { width: 2880, height: 1470 },
    fields: [{ name: "title", label: "Title", required: true }],
  },
  portfolio: {
    title: "Portfolio",
    one: "project",
    endpoint: "portfolio",
    layout: "gallery",
    href: "/admin/portfolio",
    name: (item) => item.title,
    emptyText: "Add photos of finished stands. Visitors can filter them by type.",
    image: { width: 1500, height: 1000 },
    fields: [
      { name: "title", label: "Title", required: true },
      {
        name: "service",
        label: "Type of work",
        defaultValue: "customStand",
        // The misspelt "mezzaineStand" is what existing projects are saved with.
        options: [
          { value: "customStand", label: "Custom stands" },
          { value: "mezzaineStand", label: "Mezzanine stands" },
          { value: "countryPavilion", label: "Country pavilion" },
          { value: "interiorExterior", label: "Interior and exterior design" },
          { value: "other", label: "Other" },
        ],
      },
    ],
    groupBy: "service",
  },
  services: {
    title: "Services",
    one: "service",
    endpoint: "services",
    layout: "articles",
    href: "/admin/services",
    // Adding a service saves `name`; editing it saves `title`. If both exist,
    // `title` is the later one.
    name: (item) => item.title || item.name,
    detail: "shortDescription",
    emptyText: "Each service gets its own page on the website.",
    image: { width: 1500, height: 1000 },
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "shortDescription", label: "Short description", hint: "One or two lines, shown in lists.", keepsOldValue: true },
      { name: "longDescription", label: "Full description", hint: "Shown on the service’s own page.", rows: 7, keepsOldValue: true },
    ],
  },
  brands: {
    title: "Brands",
    one: "brand",
    endpoint: "brands",
    layout: "logos",
    href: "/admin/brands",
    name: (item) => item.title,
    emptyText: "Add the logos of companies you have built for.",
    image: { width: 500, height: 300, contain: true },
    fields: [{ name: "title", label: "Name", required: true }],
  },
  testimonials: {
    title: "Testimonials",
    one: "testimonial",
    endpoint: "testimonials",
    layout: "quotes",
    href: "/admin/testimonials",
    name: (item) => item.name || item.title,
    detail: "message",
    intro: "Testimonials sent in from the website stay hidden until you show them.",
    emptyText: "Testimonials sent in from the website appear here for you to check first.",
    fields: [
      {
        name: "name",
        label: "Name",
        required: true,
        // The API has no way to update a testimonial's name.
        lockedWhenEditing: "The name can’t be changed once saved. To correct it, delete this testimonial and add it again.",
      },
      { name: "email", label: "Email", type: "email", keepsOldValue: true },
      { name: "message", label: "Message", rows: 7, required: true },
    ],
  },
};

export const isLive = (item) => item.status === "active";

import "server-only";

const TIMEOUT_MS = 8000;

function withTimeout(promise) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("Timed out reading content")), TIMEOUT_MS);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// Pages still render, minus the affected section, when the database cannot be reached.
async function list(name, read, pick) {
  try {
    const rows = await withTimeout(read());
    return rows.map(pick);
  } catch (error) {
    console.error(`Could not load ${name}:`, error.message);
    return [];
  }
}

const toService = (s) => ({
  id: s.id,
  title: s.title || s.name || "",
  image: s.image || "",
  summary: s.shortDescription || "",
  body: s.longDescription || "",
});

export const getServices = () =>
  list("services", async () => (await import("@/app/api/services/serviceServices")).default.getActiveServices(true), toService);

export const getWork = () =>
  list("portfolio", async () => (await import("@/app/api/services/portfolioServices")).default.getActivePortfolios(true),
    (p) => ({ id: p.id, title: p.title || "", image: p.image || "", type: p.service || "other" }))
    .then((rows) => rows.filter((row) => row.image));

export const getSlides = () =>
  list("home slides", async () => (await import("@/app/api/services/homeServices")).default.getActiveHomeContent(true),
    (h) => ({ id: h.id, title: h.title || "", image: h.image || "" }))
    .then((rows) => rows.filter((row) => row.image));

export const getBrands = () =>
  list("brands", async () => (await import("@/app/api/services/brandServices")).default.getActiveBrands(true),
    (b) => ({ id: b.id, title: b.title || "", image: b.image || "" }))
    .then((rows) => rows.filter((row) => row.image));

// Email is deliberately left out: it must not reach the page.
export const getTestimonials = () =>
  list("testimonials", async () => (await import("@/app/api/services/testimonialServices")).default.getActiveTestimonials(true),
    (t) => ({ id: t.id, name: t.name || "", message: t.message || "", position: t.position || "" }));

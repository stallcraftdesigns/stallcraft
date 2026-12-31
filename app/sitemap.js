import { site } from "@/lib/site";
import { getServices } from "@/lib/content";

export const revalidate = 3600;

export default async function sitemap() {
  const services = await getServices();
  const paths = ["", "/portfolio", "/services", ...services.map((s) => `/services/${s.id}`), "/about", "/testimonials", "/contact", "/privacy-policy", "/terms-and-conditions"];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}

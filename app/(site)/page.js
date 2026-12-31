import Hero from "@/components/site/Hero";
import Crowd from "@/components/site/Crowd";
import Carpet from "@/components/site/Carpet";
import BuildSequence from "@/components/site/BuildSequence";
import ServiceIndex from "@/components/site/ServiceIndex";
import WorkAisle from "@/components/site/WorkAisle";
import Planner from "@/components/site/Planner";
import Proof from "@/components/site/Proof";
import Quotes from "@/components/site/Quotes";
import Brands from "@/components/site/Brands";
import Faq from "@/components/site/Faq";
import Closing from "@/components/site/Closing";
import { getBrands, getServices, getSlides, getTestimonials, getWork } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const [slides, services, work, quotes, brands] = await Promise.all([getSlides(), getServices(), getWork(), getTestimonials(), getBrands()]);

  return (
    <>
      <Hero slides={slides} />
      <Crowd />
      <BuildSequence />
      <Carpet />
      <Proof />
      <WorkAisle work={work.slice(0, 7)} />
      <ServiceIndex services={services} />
      <Planner />
      <Quotes quotes={quotes} />
      <Brands brands={brands} />
      <Faq />
      <Closing />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/site/PageHead";
import Planner from "@/components/site/Planner";
import Closing from "@/components/site/Closing";
import { getServices } from "@/lib/content";

export const revalidate = 60;
export const metadata = {
  title: "Services",
  description: "Custom exhibition stalls, country pavilions, mezzanine stands, and interior and exterior design, fabricated and installed by one team.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHead title="Services" art="kit" tone="orange">
        Custom stalls, country pavilions, mezzanine stands, and interior and exterior design. We draw it, fabricate it and install it.
      </PageHead>
      <div className="wrap rows">
        {services.length === 0 && <p className="empty">Our service details are not loading right now. Call or message us and we will talk you through what we build.</p>}
        {services.map((service) => (
          <article key={service.id} className="row">
            {service.image && <div data-sweep><Image src={service.image} alt="" width={900} height={600} sizes="(min-width: 900px) 55vw, 100vw" /></div>}
            <div>
              <h2><Link href={`/services/${service.id}`}>{service.title}</Link></h2>
              {service.summary && <p>{service.summary}</p>}
              <Link href={`/services/${service.id}`} className="btn btn--line" aria-label={`More about ${service.title}`}>More about this</Link>
            </div>
          </article>
        ))}
      </div>
      <Planner />
      <Closing />
    </>
  );
}

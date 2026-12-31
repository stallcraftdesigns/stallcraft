import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/site/PageHead";
import Closing from "@/components/site/Closing";
import { getServices } from "@/lib/content";

export const revalidate = 60;
export const dynamicParams = true;
export const generateStaticParams = () => [];

export async function generateMetadata({ params }) {
  const { id } = await params;
  const service = (await getServices()).find((item) => item.id === id);
  return service ? { title: service.title, description: service.summary || undefined } : {};
}

export default async function ServicePage({ params }) {
  const { id } = await params;
  const services = await getServices();
  const service = services.find((item) => item.id === id);
  if (!service) notFound();
  const others = services.filter((item) => item.id !== id);

  return (
    <>
      <PageHead title={service.title} art="deck" tone="hall">{service.summary}</PageHead>
      <article className="wrap detail">
        {service.image && <div data-sweep><Image src={service.image} alt={service.title} width={1500} height={1000} priority sizes="(min-width: 900px) 60vw, 100vw" /></div>}
        <div className="prose">
          {service.body.split(/\n+/).filter(Boolean).map((text) => <p key={text}>{text}</p>)}
          <Link href="/contact" className="btn btn--orange">Get a quote</Link>
        </div>
      </article>
      {others.length > 0 && (
        <nav className="section wrap others" aria-label="Other services">
          <h2>We also build</h2>
          <ul>{others.map((item) => <li key={item.id}><Link href={`/services/${item.id}`}>{item.title}</Link></li>)}</ul>
        </nav>
      )}
      <Closing />
    </>
  );
}

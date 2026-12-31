import PageHead from "@/components/site/PageHead";
import { QuoteForm } from "@/components/site/Forms";
import { site } from "@/lib/site";

export const metadata = { title: "Contact", description: "Ask StallCraft Designs for an exhibition stall quote. Call, WhatsApp or send your plot size and show dates." };

export default function ContactPage() {
  return (
    <>
      <PageHead title="Get a quote" art="draft" tone="hall">Tell us the plot and the show. The more you know, the closer our first price will be.</PageHead>
      <section className="wrap split section--flush">
        <div className="reach">
          <h2>Rather talk?</h2>
          {site.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.label}</a>)}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="reach__mail" href={`mailto:${site.email}`}>{site.email}</a>
          <address>{site.address.map((line) => <span key={line}>{line}</span>)}</address>
          <h3>Useful to have ready</h3>
          <ul>
            <li>Stall number or floor plan</li>
            <li>Exhibitor manual from the organiser</li>
            <li>Logo and brand files</li>
            <li>A budget range</li>
          </ul>
        </div>
        <QuoteForm />
      </section>
      <iframe className="map" title="Map to the StallCraft Designs office in Indirapuram, Ghaziabad" src={site.map} loading="lazy" />
    </>
  );
}

import PageHead from "@/components/site/PageHead";
import { QuoteForm } from "@/components/site/Forms";
import { Office, ReachLinks, SocialLinks } from "@/components/site/ContactLinks";
import { site } from "@/lib/site";

export const metadata = { title: "Contact", description: "Ask StallCraft Designs for an exhibition stall quote. Call, WhatsApp or send your plot size and show dates." };

export default function ContactPage() {
  return (
    <>
      <PageHead title="Get a quote" scene="paper">Tell us the plot and the show. The more you know, the closer our first price will be.</PageHead>
      <section className="wrap split section--flush">
        <div className="reach">
          <h2>Rather talk?</h2>
          <ReachLinks />
          <SocialLinks />
          <Office />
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

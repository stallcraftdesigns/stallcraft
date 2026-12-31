import Image from "next/image";
import PageHead from "@/components/site/PageHead";
import Carpet from "@/components/site/Carpet";
import Brands from "@/components/site/Brands";
import Closing from "@/components/site/Closing";
import { getBrands } from "@/lib/content";

export const revalidate = 60;
export const metadata = { title: "About", description: "StallCraft Designs is an exhibition stall design and fabrication company based in Ghaziabad, India." };

export default async function AboutPage() {
  return (
    <>
      <PageHead title="We build the stall. You run the show." art="buildup" tone="ink">
        StallCraft Designs is an exhibition stall design and fabrication company based in Indirapuram, Ghaziabad.
      </PageHead>
      <section className="wrap about">
        <figure>
          <div data-sweep><Image src="/brand/stall-mccormick.jpg" alt="Curved white and orange exhibition stall with a round canopy and a large arch" width={1600} height={1200} sizes="(min-width: 900px) 60vw, 100vw" /></div>
          <figcaption>McCormick and Bajoria Foods, during final fit-out</figcaption>
        </figure>
        <div className="prose">
          <h2>One team, start to finish</h2>
          <p>Our designers and fabricators work together, so the stall you approve on screen is the stall that goes up in the hall. We handle design, fabrication, branding, installation and project management.</p>
          <p>We work on Indian and international exhibitions, on row stalls and full country pavilions alike.</p>
          <h2>What we are aiming for</h2>
          <p>Spaces that reflect the brand standing in them and get people talking to each other. If visitors remember your stall on the way home, we did our job.</p>
        </div>
      </section>
      <Carpet />
      <Brands brands={await getBrands()} />
      <Closing />
    </>
  );
}

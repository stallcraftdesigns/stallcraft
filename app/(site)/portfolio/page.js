import PageHead from "@/components/site/PageHead";
import Gallery from "@/components/site/Gallery";
import Closing from "@/components/site/Closing";
import { getWork } from "@/lib/content";

export const revalidate = 60;
export const metadata = { title: "Our work", description: "Exhibition stalls, mezzanine stands and country pavilions designed and built by StallCraft Designs." };

export default async function PortfolioPage() {
  return (
    <>
      <PageHead title="Our work" art="street" tone="hall">Stalls we have designed, built and handed over. Open any photo for a closer look.</PageHead>
      <div className="wrap section--flush"><Gallery work={await getWork()} /></div>
      <Closing title="Want yours on this page?" />
    </>
  );
}

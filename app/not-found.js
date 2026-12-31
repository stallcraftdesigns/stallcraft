import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";
import PageHead from "@/components/site/PageHead";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <PageHead title="This plot is empty" art="empty" tone="hall">The page you were looking for has moved or never existed.</PageHead>
      <div className="wrap actions section--flush">
        <Link href="/" className="btn btn--orange">Go to the home page</Link>
        <Link href="/portfolio" className="btn btn--line">See our work</Link>
      </div>
    </SiteShell>
  );
}

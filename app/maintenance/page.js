import "@/components/site/site.css";
import Image from "next/image";
import { archivo } from "@/components/site/fonts";
import { site } from "@/lib/site";

export const metadata = { title: "Back soon", robots: { index: false } };

export default function Maintenance() {
  return (
    <main className={`site holding ${archivo.variable}`}>
      <Image src="/brand/logo.png" alt="StallCraft Designs" width={900} height={857} priority unoptimized />
      <h1>We are refitting the site</h1>
      <p>It will be back shortly. For stall enquiries, call <a href={site.phones[0].href}>{site.phones[0].label}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </main>
  );
}

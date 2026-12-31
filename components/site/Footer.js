import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <Image src="/brand/logo.png" alt="StallCraft Designs. Experience the art of exhibition" width={900} height={857} className="footer__logo" sizes="200px" />
          <p>From concept to reality.<br />We build, you shine.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Pages</h2>
          {nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div>
          <h2>Talk to us</h2>
          {site.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.label}</a>)}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
        <address>
          <h2>Office</h2>
          {site.address.map((line) => <span key={line}>{line}</span>)}
        </address>
      </div>
      <div className="wrap footer__legal">
        <span>© {new Date().getFullYear()} StallCraft Designs</span>
        <Link href="/privacy-policy">Privacy policy</Link>
        <Link href="/terms-and-conditions">Terms and conditions</Link>
      </div>
    </footer>
  );
}

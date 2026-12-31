import Image from "next/image";
import Link from "next/link";
import { nav } from "@/lib/site";
import { Office, ReachLinks, SocialLinks } from "./ContactLinks";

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
          <ReachLinks />
          <SocialLinks />
        </div>
        <div>
          <h2>Office</h2>
          <Office />
        </div>
      </div>
      <div className="wrap footer__legal">
        <span>© {new Date().getFullYear()} StallCraft Designs</span>
        <span className="footer__credit">Developed by <a href="https://startupzila.com" target="_blank" rel="noopener noreferrer">Startupzila.com</a></span>
        <Link href="/privacy-policy">Privacy policy</Link>
        <Link href="/terms-and-conditions">Terms and conditions</Link>
      </div>
    </footer>
  );
}

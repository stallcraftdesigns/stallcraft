import "./site.css";
import { archivo } from "./fonts";
import Header from "./Header";
import Footer from "./Footer";
import Motion from "./Motion";
import CookieNote from "./CookieNote";
import WhatsAppFloat from "./WhatsAppFloat";

export default function SiteShell({ children }) {
  return (
    <div className={`site ${archivo.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="hall" aria-hidden="true" />
      <Motion />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <CookieNote />
      <WhatsAppFloat />
    </div>
  );
}

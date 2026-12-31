import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

// Lucide has no company logos, so these three are drawn here in its line style.
const Logo = ({ children }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const WhatsAppIcon = () => <Logo><path d="M3 21l1.7-5A9 9 0 1 1 8 19.4z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l.8-1.7-2.2-1.1-1 .8a5 5 0 0 1-2.1-2.1l.8-1-1.1-2.2z" /></Logo>;
const social = [
  { label: "WhatsApp", href: site.whatsapp, icon: <WhatsAppIcon /> },
  { label: "Instagram", href: site.instagram, icon: <Logo><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></Logo> },
  { label: "Facebook", href: site.facebook, icon: <Logo><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></Logo> },
];

export function ReachLinks() {
  return (
    <>
      {site.phones.map((phone) => <a key={phone.href} className="with-icon" href={phone.href}><Phone aria-hidden="true" />{phone.label}</a>)}
      <a className="with-icon reach__mail" href={`mailto:${site.email}`}><Mail aria-hidden="true" />{site.email}</a>
    </>
  );
}

export function SocialLinks() {
  return (
    <ul className="social">
      {social.map((item) => (
        <li key={item.label}><a className="icon-btn" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label}>{item.icon}</a></li>
      ))}
    </ul>
  );
}

export function Office() {
  return <address className="with-icon"><MapPin aria-hidden="true" /><span>{site.address.map((line) => <span key={line}>{line}</span>)}</span></address>;
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "cookieConsent";

export default function CookieNote() {
  const [show, setShow] = useState(false);

  useEffect(() => setShow(!document.cookie.includes(`${KEY}=`)), []);

  if (!show) return null;

  const accept = () => {
    document.cookie = `${KEY}=true; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    setShow(false);
  };

  return (
    <aside className="cookie" aria-label="Cookies">
      <p>We use cookies to run this site. <Link href="/privacy-policy">Privacy policy</Link></p>
      <button type="button" className="btn btn--orange" onClick={accept}>Accept</button>
    </aside>
  );
}

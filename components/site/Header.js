"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (href) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="header">
      <div className="wrap header__row">
        <Link href="/" className="brand" aria-label="StallCraft Designs, home">
          <Image src="/brand/mark.png" alt="" width={480} height={378} priority sizes="80px" />
          <span>StallCraft<br />Designs</span>
        </Link>
        <nav id="site-nav" className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item.href)} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a className="nav__phone" href={site.phones[0].href}>{site.phones[0].label}</a>
        </nav>
        <Link href="/contact" className="btn btn--orange header__cta">Get a quote</Link>
        <button ref={toggle} type="button" className="menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}

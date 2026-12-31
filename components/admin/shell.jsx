"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink, GalleryHorizontal, Images, Inbox, LayoutList, LogOut, Menu, MessageSquareQuote, Store, Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { LeadsProvider, useLeads } from "./leads-context";
import logo from "./logo.png";
import { AdminRoot } from "./portal";

const NAVIGATION = [
  {
    items: [
      { label: "Overview", href: "/admin/dashboard", icon: LayoutList },
      { label: "Enquiries", href: "/admin/leads", icon: Inbox, count: true },
    ],
  },
  {
    heading: "Website content",
    items: [
      { label: "Home slides", href: "/admin/home", icon: GalleryHorizontal },
      { label: "Portfolio", href: "/admin/portfolio", icon: Images },
      { label: "Services", href: "/admin/services", icon: Wrench },
      { label: "Brands", href: "/admin/brands", icon: Store },
      { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
    ],
  },
];

const STANDALONE = ["/admin/login", "/admin/logout"];

export function AdminShell({ fontClass, children }) {
  const pathname = usePathname();

  if (STANDALONE.includes(pathname)) {
    return <AdminRoot className={fontClass}>{children}</AdminRoot>;
  }

  return (
    <AdminRoot className={fontClass}>
      <LeadsProvider>
        <a
          href="#admin-main"
          className="fixed top-2 left-2 z-60 -translate-y-20 bg-ink px-4 py-2 font-semibold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)]">
          <MobileBar />
          <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto bg-hall lg:flex">
            <Link href="/admin/dashboard" className="mx-5 mt-5 mb-7 self-start">
              <Image src={logo} alt="StallCraft Designs, admin overview" width={104} priority />
            </Link>
            <Navigation />
          </aside>
          <main id="admin-main" tabIndex={-1} className="min-w-0 outline-none">
            {children}
          </main>
        </div>
        <Toaster />
      </LeadsProvider>
    </AdminRoot>
  );
}

function MobileBar() {
  const [open, setOpen] = useState(false);
  const { newCount } = useLeads();
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 bg-hall pr-2 pl-4 lg:hidden">
      <Link href="/admin/dashboard">
        <Image src={logo} alt="StallCraft Designs, admin overview" width={44} priority />
      </Link>
      {newCount > 0 && (
        <Link href="/admin/leads" className="ml-auto flex h-10 items-center font-semibold underline underline-offset-4">
          {newCount} new
        </Link>
      )}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className={cn("size-11", !newCount && "ml-auto")} aria-label="Open menu">
            <Menu className="size-6!" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="bg-hall">
          <SheetTitle className="mt-6 mb-6 px-5">Menu</SheetTitle>
          <SheetDescription className="sr-only">Pages in the admin panel</SheetDescription>
          <Navigation onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}

function Navigation({ onNavigate }) {
  const pathname = usePathname();
  const { newCount } = useLeads();
  const linkClasses =
    "flex h-10 items-center gap-3 rounded-sweep pr-3 pl-5 font-semibold transition-colors hover:bg-white focus-visible:-outline-offset-2 [&_svg]:size-4.5";

  return (
    <nav aria-label="Admin" className="flex flex-1 flex-col gap-6 overflow-y-auto pr-3 pb-5">
      {NAVIGATION.map((group, index) => (
        <div key={index}>
          {group.heading && <p className="mb-1.5 pl-5 text-sm text-muted">{group.heading}</p>}
          <ul>
            {group.items.map(({ label, href, icon: Icon, count }) => {
              const current = pathname === href || (pathname === "/admin" && href === "/admin/dashboard");
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={current ? "page" : undefined}
                    className={cn(linkClasses, current && "bg-ink text-white hover:bg-ink")}
                  >
                    <Icon aria-hidden />
                    {label}
                    {count && newCount > 0 && (
                      <span className="ml-auto min-w-7 rounded-full bg-orange px-2 py-0.5 text-center text-sm font-bold text-ink tabular-nums">
                        {newCount}
                        <span className="sr-only"> new</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <ul className="mt-auto">
        <li>
          <a href="/" target="_blank" rel="noopener" className={linkClasses}>
            <ExternalLink aria-hidden />
            View website
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <Link href="/admin/logout" prefetch={false} onClick={onNavigate} className={linkClasses}>
            <LogOut aria-hidden />
            Log out
          </Link>
        </li>
      </ul>
    </nav>
  );
}

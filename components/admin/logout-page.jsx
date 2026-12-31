"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import logo from "./logo.png";

export function LogoutPage() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Middleware needs both cookies. authToken is HttpOnly, so it can't be
    // removed from here; without isAuth it no longer opens the admin.
    document.cookie = "isAuth=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; secure; samesite=strict";
    setDone(true);
  }, []);

  return (
    <main className="flex min-h-dvh flex-col px-6 py-7 sm:px-12 sm:py-10 lg:px-20">
      <Image src={logo} alt="StallCraft Designs" width={104} priority />
      <div className="my-auto py-10 lg:ml-[8vw]">
        <div role="status">
          <h1 className="heading text-4xl lg:text-5xl">{done ? "You’re logged out" : "Logging out"}</h1>
        </div>
        {/* Plain links: a full page load drops admin pages kept in memory. */}
        <div className="mt-7 flex flex-wrap gap-2">
          <Button asChild size="lg">
            <a href="/admin/login">Log in again</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="/">Go to the website</a>
          </Button>
        </div>
      </div>
    </main>
  );
}

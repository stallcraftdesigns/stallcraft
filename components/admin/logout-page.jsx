"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { api } from "./lib/api";
import logo from "./logo.png";

export function LogoutPage() {
  const [state, setState] = useState("working");
  const done = state === "done";

  // The login cookie can't be read or removed by scripts, so the server clears it.
  const logOut = useCallback(async () => {
    setState("working");
    try {
      await api("auth", { method: "DELETE" });
      setState("done");
    } catch {
      setState("failed");
    }
  }, []);

  useEffect(() => {
    logOut();
  }, [logOut]);

  return (
    <main className="flex min-h-dvh flex-col px-6 py-7 sm:px-12 sm:py-10 lg:px-20">
      <Image src={logo} alt="StallCraft Designs" width={104} priority />
      <div className="my-auto py-10 lg:ml-[8vw]">
        <div role="status">
          <h1 className="heading text-4xl lg:text-5xl">{{ working: "Logging out", done: "You’re logged out", failed: "You’re still logged in" }[state]}</h1>
          {state === "failed" && <p className="mt-3 text-base text-muted">The server could not be reached. Check your connection and try again.</p>}
        </div>
        {/* Plain links: a full page load drops admin pages kept in memory. */}
        <div className="mt-7 flex flex-wrap gap-2">
          {state === "failed" && (
            <Button size="lg" onClick={logOut}>
              Log out
            </Button>
          )}
          {done && (
            <Button asChild size="lg">
              <a href="/admin/login">Log in again</a>
            </Button>
          )}
          <Button asChild size="lg" variant="outline">
            <a href="/">Go to the website</a>
          </Button>
        </div>
      </div>
    </main>
  );
}

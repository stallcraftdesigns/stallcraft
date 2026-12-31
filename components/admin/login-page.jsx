"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "./lib/api";
import logo from "./logo.png";
import { Spinner } from "./page-parts";
import { Sweep } from "./sweep";

export function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const passwordInput = useRef(null);

  const logIn = async (event) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await api("auth", { method: "POST", json: { email: email.trim(), password } });
      router.push("/admin/dashboard"); // stay busy until the next page replaces this one
    } catch (reason) {
      setError(reason.message);
      setBusy(false);
      passwordInput.current?.focus();
    }
  };

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden px-6 py-7 sm:px-12 sm:py-10 lg:px-20">
      {/* The form sits where the logo has its initials, inside the curve. */}
      <Sweep className="pointer-events-none absolute max-sm:top-[34rem] max-sm:-right-16 max-sm:h-[30rem] sm:top-[-9vh] sm:right-[-6vw] sm:h-[122vh] max-lg:sm:right-[-38vw]" />
      <Image src={logo} alt="StallCraft Designs" width={104} priority />
      <div className="relative my-auto w-full max-w-sm py-10 max-sm:mt-12 max-sm:mb-0 lg:ml-[8vw]">
        <h1 className="heading text-5xl lg:text-6xl">Admin</h1>
        <p className="mt-3 text-base text-muted">Log in to see enquiries and update the website.</p>
        <form onSubmit={logIn} className="mt-8 grid gap-5">
          <div className="grid gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="username"
              required
              className="h-12"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                ref={passwordInput}
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                className="h-12 pr-12"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-1 right-1"
                aria-label="Show password"
                aria-pressed={showPassword}
                onClick={() => setShowPassword((shown) => !shown)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </div>
          {error && (
            <p role="alert" className="bg-danger-light px-3 py-2.5 font-semibold text-danger">
              {error}
            </p>
          )}
          <Button type="submit" size="lg" className="justify-self-start" disabled={busy}>
            {busy && <Spinner />}
            {busy ? "Logging in" : "Log in"}
          </Button>
        </form>
      </div>
    </main>
  );
}

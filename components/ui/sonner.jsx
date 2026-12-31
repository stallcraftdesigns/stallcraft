"use client";

import { Toaster as Sonner } from "sonner";

function Toaster(props) {
  return (
    <Sonner
      // Centred and one at a time, so it never sits on the row actions at the right.
      position="bottom-center"
      visibleToasts={1}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center gap-3 rounded-sweep bg-ink py-3 pr-5 pl-4 font-sans text-[0.9375rem] font-semibold text-white",
          error: "bg-danger!",
          description: "font-normal",
          actionButton: "ml-auto shrink-0 underline underline-offset-4 focus-visible:outline-white",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };

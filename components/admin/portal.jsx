"use client";

import { createContext, useContext, useState } from "react";

const PortalContext = createContext(undefined);

/**
 * Root element of the admin. Dialogs, sheets and menus render inside it rather
 * than in <body>, because the admin styles only apply within .sc-admin.
 */
export function AdminRoot({ className, children }) {
  const [container, setContainer] = useState(null);
  return (
    <div className={`sc-admin ${className ?? ""}`}>
      <PortalContext.Provider value={container}>{children}</PortalContext.Provider>
      <div ref={setContainer} />
    </div>
  );
}

export function usePortalContainer() {
  return useContext(PortalContext) ?? undefined;
}

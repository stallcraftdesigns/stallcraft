import { Suspense } from "react";
import { LeadsPage } from "@/components/admin/leads-page";

export const metadata = { title: "Enquiries" };

export default function Page() {
  return (
    <Suspense>
      <LeadsPage />
    </Suspense>
  );
}

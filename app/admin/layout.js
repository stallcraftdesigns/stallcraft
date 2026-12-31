import { Archivo } from "next/font/google";
import { AdminShell } from "@/components/admin/shell";
import "./admin.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata = {
  title: { template: "%s | StallCraft admin", default: "StallCraft admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <AdminShell fontClass={archivo.variable}>{children}</AdminShell>;
}

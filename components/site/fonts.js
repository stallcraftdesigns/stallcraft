import { Archivo } from "next/font/google";

// One family throughout: wide cuts for signage-style headlines, normal width for reading.
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

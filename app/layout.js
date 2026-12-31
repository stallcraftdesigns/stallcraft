import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "StallCraft Designs | Exhibition stall design and fabrication",
    template: "%s | StallCraft Designs",
  },
  description:
    "StallCraft Designs plans, fabricates and installs custom exhibition stalls, country pavilions and mezzanine stands in India and worldwide.",
  openGraph: { siteName: site.name, type: "website", images: ["/brand/stall-mccormick.jpg"] },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

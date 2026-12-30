import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

// next/font loads the font at build time and serves it itself (privacy-friendly)
const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Handwerk – Your master craftsmen for renovations, extensions and refurbishment",
  description:
    "Kitchens, bathrooms, loft conversions, extensions, refurbishment and outdoor spaces – clean, on schedule and to master-craft quality from a single source.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}

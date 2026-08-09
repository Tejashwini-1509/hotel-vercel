import type { Metadata } from "next";
import { Young_Serif, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Malgudi's Naati Style Hotel — BTM 2nd Stage",
  description:
    "Malgudi's Naati Style Hotel, BTM 2nd Stage, Bengaluru. Food is not just fuel; it's an experience. Digital menu, table booking, take away and home delivery within 1.5km.",
  openGraph: {
    title: "Malgudi's Naati Style Hotel — BTM 2nd Stage",
    description:
      "Food is not just fuel; it's an experience. Naati-style food in BTM Layout, Bengaluru.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

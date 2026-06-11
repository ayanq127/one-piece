import type { Metadata } from "next";
import { Pirata_One, Cinzel } from "next/font/google";
import "./globals.css";

const pirataOne = Pirata_One({
  variable: "--font-pirata",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thousand Sunny — Straw Hat Pirates",
  description:
    "A scroll-controlled voyage across the Grand Line aboard the Thousand Sunny. Marine intelligence dossier on the Straw Hat Pirates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pirataOne.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-op-navy text-parchment">
        {children}
      </body>
    </html>
  );
}

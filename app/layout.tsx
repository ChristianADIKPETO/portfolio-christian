import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Christian ADIKPETO — Technicien IMI & fondateur de CA Technology",
  description:
    "Portfolio de Christian ADIKPETO à Togbin-Daho, Cotonou : maintenance informatique, réseaux, robotique, création web et vidéo. Fondateur de CA Technology.",
  openGraph: {
    title: "Christian ADIKPETO — Portfolio",
    description:
      "Technicien IMI, fondateur de CA Technology à Cotonou : informatique, réseaux, robotique, web et vidéo.",
    type: "website",
    locale: "fr_FR",
    images: ["/images/christian-premier-plan.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

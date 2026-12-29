import type { Metadata } from "next";
import { Allura, Anton, Inter } from "next/font/google";
import { CommandMenuProvider } from "@/components/command-menu";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allura",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.displayName} (${PROFILE.alias}) — Full-Stack Developer & Security Builder`,
    template: `%s | ${PROFILE.displayName} (${PROFILE.alias})`,
  },
  description:
    "Editorial portfolio of Gedion Aschalew (Yirubal): full-stack web & mobile engineer and cybersecurity builder based in Mekelle, Ethiopia. Layer 7 WAF, NetStitch v0.3.0, PKI Issuing CA, SootUp platform, Flutter, Next.js, Go, and Spring Boot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${allura.variable}`}
    >
      <body className="min-h-screen bg-bg text-fg antialiased">
        <CommandMenuProvider>{children}</CommandMenuProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import { PageTransition } from "@/components/animations/PageTransition";
import { LoadingAnimation } from "@/components/animations/LoadingAnimation";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  title: "Estatein - Real Estate Business",
  description: "Discover Your Dream Property with Estatein",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body>
        <LoadingAnimation />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}

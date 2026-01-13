import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. Pratik Mondal | Assistant Professor, SRMIST",
  description: "Academic portfolio of Dr. Pratik Mondal - Assistant Professor at SRM Institute of Science & Technology. Specializing in Microwave Circuits, RF Systems, and Metamaterials research.",
  keywords: ["Dr. Pratik Mondal", "SRMIST", "Microwave Circuits", "RF Engineering", "Metamaterials", "ECE Professor", "PhD Electronics"],
  authors: [{ name: "Dr. Pratik Mondal" }],
  openGraph: {
    title: "Dr. Pratik Mondal | Assistant Professor, SRMIST",
    description: "Academic portfolio showcasing research in Microwave Circuits, Coplanar Waveguide, and Metamaterials",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}

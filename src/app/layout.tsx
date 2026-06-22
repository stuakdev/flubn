import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./components/Providers";
import React, { Suspense } from "react";

export const metadata: Metadata = {
  title: {
    default: "Flubn - Premium Influencer Marketing Platform",
    template: "%s | Flubn"
  },
  description: "Connect with top verified creators and build high-ROI campaigns effortlessly on Flubn. Browse by platforms, category, and locations.",
  keywords: ["influencer marketing", "brand collaboration", "verified creators", "instagram influencers", "youtube influencers"],
  authors: [{ name: "Flubn Team" }],
  openGraph: {
    title: "Flubn - Premium Influencer Marketing Platform",
    description: "Connect with top verified creators and build high-ROI campaigns.",
    url: "https://flubn.com",
    siteName: "Flubn",
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="font-sans antialiased text-[#1a1a2e] bg-[#f8f9fc]">
        <Providers>
          <Suspense fallback={<div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center font-sans text-[#64748b]">Loading...</div>}>
            {children}
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}

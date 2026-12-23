
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const websiteUrl = "https://mithratechnet.com";

export const metadata: Metadata = {
  metadataBase: new URL(websiteUrl),

  title: {
    default:
      "Mithratechnet | IT Infrastructure, Network Solutions & Cybersecurity",
    template: "%s | Mithratechnet",
  },

  description:
    "Mithratechnet offers IT infrastructure consulting, network architecture, network security, SD-WAN, cloud networking, data center networking and managed IT support in India.",

  applicationName: "Mithratechnet",

  keywords: [
    "Mithratechnet",
    "IT infrastructure consulting India",
    "Network consulting Hyderabad",
    "Network design and implementation",
    "Network security services",
    "SD-WAN solutions",
    "Cloud networking solutions",
    "Managed IT services India",
    "Data center networking",
    "IT network procurement",
  ],

  authors: [{ name: "Mithratechnet" }],
  creator: "Mithratechnet",
  publisher: "Mithratechnet",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: websiteUrl,
    siteName: "Mithratechnet",
    title: "Mithratechnet | IT Solutions & Cybersecurity",
    description:
      "Professional IT infrastructure, network architecture and cybersecurity solutions for businesses.",
    images: [
      {
        url: "/images/mithratechnet-logo.png",
        alt: "Mithratechnet Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mithratechnet | IT Solutions & Cybersecurity",
    description:
      "IT infrastructure, enterprise networking and cybersecurity solutions.",
    images: ["/images/mithratechnet-logo.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <GoogleTagManager gtmId="GTM-TVWTHHZD" />

      <body className="flex min-h-full flex-col bg-white font-sans">
        {/* Global Navigation */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Floating Contact */}
        <FloatingContact />

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
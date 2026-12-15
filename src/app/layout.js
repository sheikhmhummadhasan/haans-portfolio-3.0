import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/Navbar";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/next";
import VisitorTracker from "@/component/VisitorTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "HairLoop - Find Your Dream Job",
  description: "Find your dream job with HairLoop. Explore thousands of opportunities and connect with top employers.",

  openGraph: {
    title: "HairLoop - Find Your Dream Job",
    description: "Find your dream job with HairLoop.",
    url: "https://hairloop-forntend.vercel.app",
    siteName: "HairLoop",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
        alt: "HairLoop Website Preview",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "HairLoop - Find Your Dream Job",
    description: "Find your dream job with HairLoop.",
    images: ["/preview.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
         <VisitorTracker />
        {children}
        <Toaster />
        {/* <Analytics /> */}
      </body>
    </html>
  );
}

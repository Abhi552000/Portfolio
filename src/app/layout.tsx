import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const viewport: Viewport = {
  themeColor: "#e7edf4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Abhishek Kumar Singh — Software Developer",
  description:
    "Abhishek Kumar Singh is a software developer with 4+ years of experience working with React, Next.js, TypeScript, Node.js, micro-frontends, and monorepos.",
  keywords: [
    "Abhishek Kumar Singh",
    "Software Developer",
    "ReactJS",
    "NextJS",
    "TypeScript",
    "Node.js",
    "Module Federation",
    "Nx",
    "Turborepo",
    "Kolkata",
  ],
  authors: [{ name: "Abhishek Kumar Singh" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Abhishek Kumar Singh — Software Developer",
    description:
      "Software developer with 4+ years of experience building web applications with React, Next.js, TypeScript, and Node.js.",
    url: "https://abhisheksingh.dev",
    siteName: "Abhishek Kumar Singh",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Kumar Singh — Software Developer",
    description:
      "Software developer with 4+ years of experience building web applications with React, Next.js, TypeScript, and Node.js.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#e7edf4] text-slate-900 selection:bg-teal-100 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Form Magic - Drag & Drop Form Builder",
  description: "Build beautiful forms with drag-and-drop simplicity",
  keywords: [
    "form builder",
    "drag and drop form builder",
    "visual form creator",
    "online form maker",
    "form generator",
    "no code form builder",
    "create forms online",
    "build forms without coding",
    "contact form builder",
    "survey form creator",
    "registration form maker",
    "custom form generator",
    "responsive form builder",
    "form design tool",
    "how to create forms without coding",
    "best drag and drop form builder",
    "free online form creator tool",
    "visual form builder for websites",
    "create contact forms easily",
    "build survey forms online",
    "no code form creation tool",
    "responsive form maker free",
    "React form builder",
    "TypeScript form generator",
    "JSON form schema",
    "form validation tool",
    "dynamic form creator",
    "form builder component",
    "open source form builder",
    "business form creator",
    "event registration forms",
    "job application forms",
    "feedback form builder",
    "lead generation forms",
    "customer survey tool",
    "membership form creator",
    "volunteer registration forms",
    "mobile responsive forms",
    "form field validation",
    "nested form containers",
    "multi-column forms",
    "form export JSON",
    "real-time form preview",
    "drag drop interface",
    "form customization tool",
    "alternative to Typeform",
    "alternative to Google Forms",
    "alternative to JotForm",
    "alternative to Wufoo",
    "free form builder like Typeform",
    "open source Google Forms alternative",
    "create forms quickly",
    "easy form building",
    "simple form creator",
    "user-friendly form builder",
    "professional form design",
    "form creation made easy",
    "build forms in minutes",
  ],
  authors: [{ name: "Ayush Papnai", url: "https://www.ayushpapnai.in/" }],
  openGraph: {
    title: "Form Magic - Drag & Drop Form Builder",
    description: "Build beautiful forms with drag-and-drop simplicity",
    url: "https://formmagic.ayushpapnai.in/",
    siteName: "Form Magic",
    images: [
      {
        url: "/formMagic_logo.webp",
        width: 1200,
        height: 630,
        alt: `Form Magic - Drag & Drop Form Builder`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Form Magic - Drag & Drop Form Builder",
    description: "Build beautiful forms with drag-and-drop simplicity",
    images: ["/logo.webp"],
    creator: "@ayushpapnai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}

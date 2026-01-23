import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const harveySans = localFont({
  src: "../fonts/HarveySansDiatypeVariable.woff2",
  variable: "--font-harvey-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Text Editor Prototype",
  description: "Rapid UI prototyping playground",
  openGraph: {
    title: "Text Editor Prototype",
    description: "Rapid UI prototyping playground",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prototype",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Text Editor Prototype",
    description: "Rapid UI prototyping playground",
    images: ["/og-image.png"],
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
        className={`${harveySans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

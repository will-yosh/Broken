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
  title: "Chat",
  description: "AI-powered chat assistant",
  openGraph: {
    title: "Chat",
    description: "AI-powered chat assistant",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Chat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chat",
    description: "AI-powered chat assistant",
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

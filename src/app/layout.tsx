import type { Metadata } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nothing_you = Caveat({
  weight: '600',
  variable: '--font-nothing',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Dayne's Desktop",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${nothing_you.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

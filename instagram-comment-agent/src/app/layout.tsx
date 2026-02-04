import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "InstaComment Studio",
  description:
    "Generate high-converting Instagram comments tuned to your tone, goal, and content format.",
  openGraph: {
    title: "InstaComment Studio",
    description:
      "Instantly spin up polished Instagram replies tailored to any post, tone, or community goal.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "InstaComment Studio",
    description:
      "Drop engaging Instagram comments in seconds—no AI API required.",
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
        {children}
      </body>
    </html>
  );
}

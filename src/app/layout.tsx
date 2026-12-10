import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bavankumar Baskar | Software Engineer · Full-Stack, Python & AI/ML",
  description:
    "Portfolio of Bavankumar Baskar — Computer Science graduate (CGPA 8.75) building scalable Next.js, Python, Django, FastAPI, SQL, Power BI, and AI/ML solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#faf8f5] dark:bg-[#0b0b0f] text-stone-900 dark:text-neutral-100 selection:bg-emerald-200 selection:text-emerald-950 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}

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
  title: "Md. Shahin Bashar — Senior Software Engineer",
  description:
    "Portfolio of Md. Shahin Bashar — Senior Software Engineer I at Brain Station 23. Flutter, Dart, Android, Kotlin specialist building mobile experiences.",
  keywords: [
    "Md. Shahin Bashar",
    "Shahin Bashar",
    "Flutter Developer",
    "Android Developer",
    "Mobile Engineer",
    "Brain Station 23",
    "sbiitju",
  ],
  authors: [{ name: "Md. Shahin Bashar", url: "https://github.com/shahinbashar" }],
  openGraph: {
    title: "Md. Shahin Bashar — Senior Software Engineer",
    description:
      "Senior Software Engineer specialising in Flutter and Native Android. Portfolio, projects, experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-400/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}

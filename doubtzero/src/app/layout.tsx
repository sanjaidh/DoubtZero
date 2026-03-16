import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingChatButton from "@/components/FloatingChatButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "DoubtZero — AI Doubt Clearing Platform",
  description:
    "Get instant AI-powered explanations for your academic doubts. Ask questions, learn concepts, and explore knowledge graphs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <FloatingChatButton />
      </body>
    </html>
  );
}

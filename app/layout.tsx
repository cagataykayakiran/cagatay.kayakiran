import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-main",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Çağatay Kayakıran | Full Stack Developer",
  description:
    "Full Stack Developer - Java, Spring Boot, React, TypeScript ile ölçeklenebilir sistemler geliştiriyorum.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-[family-name:var(--font-main)] leading-relaxed">
        {children}
      </body>
    </html>
  );
}

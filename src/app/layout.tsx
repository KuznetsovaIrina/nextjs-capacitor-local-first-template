import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lora, Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["cyrillic", "latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: "Моё приложение",
  description: "Универсальный шаблон мобильного приложения.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${montserrat.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

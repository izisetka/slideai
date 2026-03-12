import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlideAI — Генератор презентаций с ИИ",
  description: "Создавайте профессиональные презентации за секунды с помощью искусственного интеллекта",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

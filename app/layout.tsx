import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "¿Cuál es tu personalidad cafetera?",
  description: "Descubre qué café eres en 5 preguntas — Basecamp Coffee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className={`${spaceGrotesk.className} min-h-full`}>{children}</body>
    </html>
  );
}

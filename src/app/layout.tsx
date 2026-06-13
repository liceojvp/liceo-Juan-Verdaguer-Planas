import type { Metadata } from "next";
import { Outfit, Merriweather } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const merriweather = Merriweather({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Liceo Dr. Juan Verdaguer Planas — Recoleta",
  description:
    "Plataforma educativa del Liceo Dr. Juan Verdaguer Planas. Formación artística, medioambiental y multicultural en Recoleta, Chile.",
  keywords: [
    "liceo",
    "recoleta",
    "educación",
    "colegio",
    "verdaguer",
    "arte",
    "medio ambiente",
    "multicultural",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${outfit.variable} ${merriweather.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

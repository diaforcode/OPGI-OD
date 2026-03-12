import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPGI Ouled Djellal",
  description: "Office de Promotion et de Gestion Immobilière d'Ouled Djellal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

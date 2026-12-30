
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Temporada Litoral | Viva o Guarujá",
  description:
    "Encontre sua próxima hospedagem no Guarujá. Casas e apartamentos para aproveitar o litoral com conforto e tranquilidade.",
  keywords: [
    "Temporada Litoral",
    "Aluguel por temporada",
    "Guarujá",
    "Hospedagem no Guarujá",
    "Casas de temporada",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

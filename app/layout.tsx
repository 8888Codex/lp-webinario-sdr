import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Como Qualificar 3× Mais Leads Sem Contratar Mais Gente | Sistema 3Q™",
  description: "Descubra o Sistema 3Q™ que empresas R$2M–R$20M usam pra transformar 60% de leads desperdiçados em reuniões qualificadas — enquanto seu time dorme, sem aumentar folha.",
  keywords: "qualificação de leads, IA para vendas, SDR com IA, automação comercial, CRM, HubSpot, Pipedrive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}


// app/layout.tsx
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Viagem Pré-Paga",
  description: "Plataforma de pacotes de viagem pré-pagos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="font-sans flex flex-col min-h-screen">
        {/* Header fixo no topo */}
        <Header />

        {/* Conteúdo principal com espaçamento para não ficar atrás do header */}
        <main className="flex-grow pt-5">{children}</main>

        {/* Footer no final */}
        <Footer />
      </body>
    </html>
  );
}

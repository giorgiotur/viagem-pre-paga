import PacoteHeader from "@/components/PacoteHeader";
import PacoteGaleria from "@/components/PacoteGaleria";
import PacoteDetalhes from "@/components/PacoteDetalhes";
import PacotePreco from "@/components/PacotePreco";
import PacoteVoo from "@/components/PacoteVooTabela";
import PacoteHospedagem from "@/components/PacoteHospedagem";
import PacoteRegulamento from "@/components/PacoteRegulamento";

export default async function PacoteDetalhesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const pacoteMock = {
    id,
    destino: "Rio de Janeiro, Brasil",
    periodo: "17/07/2025 à 23/07/2025",
    melhorPreco: true,
    vagas: 12,
    imagens: ["/imagem/pacote1.jpg", "/imagem/pacote2.jpg", "/imagem/pacote3.jpg"],
    preco: 1110,
    voo: {
      ida: [
        {
          numero: "LA4589",
          data: "2025-07-20",
          origem: "Campo Grande, CGR",
          destino: "São Paulo, GRU",
          saida: "04:30",
          chegada: "07:10",
          duracao: "1h40m",
          direto: true,
          cia: "Latam",
          logo: "/imagem/latam.png",
          bagagem: "1 Bagagem de mão 10kg",
          classe: "Econômica",
          familia: "Light",
          status: "HK"
        },
        {
          numero: "LA3392",
          data: "2025-07-20",
          origem: "São Paulo, GRU",
          destino: "Rio de Janeiro, GIG",
          saida: "09:30",
          chegada: "10:35",
          duracao: "1h05m",
          direto: true,
          cia: "Latam",
          logo: "/imagem/latam.png",
          bagagem: "1 Bagagem de mão 10kg",
          classe: "Econômica",
          familia: "Light",
          status: "HK"
        }
      ],
      volta: [
        {
          numero: "LA4519",
          data: "2025-07-25",
          origem: "Rio de Janeiro, GIG",
          destino: "São Paulo, GRU",
          saida: "15:00",
          chegada: "16:05",
          duracao: "1h05m",
          direto: true,
          cia: "Latam",
          logo: "/imagem/latam.png",
          bagagem: "1 Bagagem de mão 10kg",
          classe: "Econômica",
          familia: "Light",
          status: "HK"
        },
        {
          numero: "LA3534",
          data: "2025-07-25",
          origem: "São Paulo, GRU",
          destino: "Campo Grande, CGR",
          saida: "17:30",
          chegada: "19:10",
          duracao: "1h40m",
          direto: true,
          cia: "Latam",
          logo: "/imagem/latam.png",
          bagagem: "1 Bagagem de mão 10kg",
          classe: "Econômica",
          familia: "Light",
          status: "HK"
        }
      ]
    },
    hospedagem: {
      nome: "Hotel Bourbon Barra Premium Residence",
      descricao:
        "Apartamento decorado, TV LCD com canais à cabo, ar-condicionado split, frigobar. Localizado próximo à praia.",
      imagens: [
        "/imagem/nobile.jpg",
        "/imagem/nobile2.jpg",
        "/imagem/nobile3.jpg"
      ],
      regime: "Café da manhã incluso",
      acomodacao: "Apartamento Luxo com Vista Mar",
      checkin: "2025-07-17",
      checkout: "2025-07-23"
    },
    regulamento: [
      "Valores sujeitos a alteração sem aviso prévio.",
      "Promoção válida enquanto houver disponibilidade.",
      "Não inclui taxas de embarque.",
    ],
  };

  return (
    <section className="bg-gray-50 py-6">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <PacoteHeader
            destino={pacoteMock.destino}
            periodo={pacoteMock.periodo}
            melhorPreco={pacoteMock.melhorPreco}
            subtitulo="Pacote Aéreo + Hotel"
            vagas={pacoteMock.vagas}
          />
        </div>

        {/* Galeria + Preço + Detalhes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-6 rounded-lg shadow-md">
          <div className="lg:col-span-7">
            <PacoteGaleria imagens={pacoteMock.imagens} />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <PacoteDetalhes hospedagem={pacoteMock.hospedagem.nome} />

            <PacotePreco
              valorTotal={pacoteMock.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
              whatsappLink={`https://wa.me/5599999999999?text=Olá! Quero reservar o pacote para ${pacoteMock.destino}`}
            />
          </div>
        </div>

        {/* Aéreo + Hospedagem + Regulamento */}
        <div className="mt-6 space-y-6">
          <PacoteVoo trechos={pacoteMock.voo} />
          <PacoteHospedagem hospedagem={pacoteMock.hospedagem} />
          <PacoteRegulamento regras={pacoteMock.regulamento} />
        </div>
      </div>
    </section>
  );
}

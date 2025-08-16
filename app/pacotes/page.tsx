"use client";

import { useState, useEffect, useMemo } from "react";
import CardPacote from "@/components/CardPacote";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Skeleton simplificado
function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col border border-gray-200 animate-pulse">
      <div className="h-48 bg-gray-200 w-full"></div>
      <div className="p-4 flex flex-col flex-1 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-6 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>
  );
}

export default function PacotesPage() {
  // Lista original (mock)
  const pacotesMock = [
    {
      imagem: "/imagem/buenos-aires.jpg",
      destino: "Buenos Aires - Argentina",
      hotel: "Hotel Teste",
      data: "27/01 a 02/02",
      duracao: "7 dias e 6 noites",
      parcelas: 10,
      valorParcela: 413.2,
      formaPagamento: "boleto bancário ou cartão de crédito",
      detalhesPagamento: "por pessoa em apto duplo. Taxas inclusas.",
      linkMaisInfo: "https://wa.me/5500000000000",
      mes: "Janeiro",
      ano: "2025",
      preco: 413.2,
    },
    {
      imagem: "/imagem/maceio.jpg",
      destino: "Maceió - Brasil",
      hotel: "Resort Beira-Mar",
      data: "15/02 a 22/02",
      duracao: "8 dias e 7 noites",
      parcelas: 10,
      valorParcela: 512.5,
      formaPagamento: "boleto bancário ou cartão de crédito",
      detalhesPagamento: "por pessoa em apto duplo. Taxas inclusas.",
      linkMaisInfo: "https://wa.me/5500000000000",
      mes: "Fevereiro",
      ano: "2025",
      preco: 512.5,
    },
    {
      imagem: "/imagem/porto-seguro.jpg",
      destino: "Porto Seguro - Brasil",
      hotel: "Hotel Tropical",
      data: "05/03 a 11/03",
      duracao: "7 dias e 6 noites",
      parcelas: 10,
      valorParcela: 398.99,
      formaPagamento: "boleto bancário ou cartão de crédito",
      detalhesPagamento: "por pessoa em apto duplo. Taxas inclusas.",
      linkMaisInfo: "https://wa.me/5500000000000",
      mes: "Março",
      ano: "2025",
      preco: 398.99,
    },
    // Adicione mais mocks para testar paginação
  ];

  // Estados
  const [filtroDestino, setFiltroDestino] = useState("");
  const [filtroMes, setFiltroMes] = useState("");
  const [filtroAno, setFiltroAno] = useState("");
  const [filtroPreco, setFiltroPreco] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const cardsPerPage = 9;

  // Filtragem com memoização
  const pacotesFiltrados = useMemo(() => {
    return pacotesMock.filter((pacote) => {
      const destinoOK =
        filtroDestino === "" || pacote.destino.includes(filtroDestino);
      const mesOK = filtroMes === "" || pacote.mes === filtroMes;
      const anoOK = filtroAno === "" || pacote.ano === filtroAno;
      const precoOK =
        filtroPreco === "" ||
        (filtroPreco === "menor" && pacote.preco <= 450) ||
        (filtroPreco === "maior" && pacote.preco > 450);

      return destinoOK && mesOK && anoOK && precoOK;
    });
  }, [filtroDestino, filtroMes, filtroAno, filtroPreco]);

  // Paginação
  const totalPages = Math.ceil(pacotesFiltrados.length / cardsPerPage);
  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = pacotesFiltrados.slice(indexOfFirstCard, indexOfLastCard);

  // Simulação de loading
  useEffect(() => {
    setIsLoading(true);
    const timeout = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timeout);
  }, [filtroDestino, filtroMes, filtroAno, filtroPreco, currentPage]);

  // Animações
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="bg-gray-50 py-6">
      <div className="container mx-auto px-4">

        {/* 🔹 Banner responsivo */}
        <div className="mb-6">
          <picture>
            <source
              media="(max-width: 640px)"
              srcSet="/imagem/bannerserasamobile.png"
            />
            <img
              src="/imagem/bannerserasa.png"
              alt="Sem consulta ao SPC e Serasa"
              className="w-full h-28 object-cover rounded-lg shadow-md"
            />
          </picture>
        </div>

        {/* 🔹 Filtros */}
        <div className="bg-white shadow-md rounded-lg p-4 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <select
              value={filtroDestino}
              onChange={(e) => {
                setFiltroDestino(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full hover:border-blue-500 focus:ring-2 focus:ring-blue-500 transition text-sm"
            >
              <option value="">Destino</option>
              <option value="Buenos Aires">Buenos Aires</option>
              <option value="Maceió">Maceió</option>
              <option value="Porto Seguro">Porto Seguro</option>
            </select>
            <select
              value={filtroMes}
              onChange={(e) => {
                setFiltroMes(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full hover:border-blue-500 focus:ring-2 focus:ring-blue-500 transition text-sm"
            >
              <option value="">Mês</option>
              <option value="Janeiro">Janeiro</option>
              <option value="Fevereiro">Fevereiro</option>
              <option value="Março">Março</option>
            </select>
            <select
              value={filtroAno}
              onChange={(e) => {
                setFiltroAno(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full hover:border-blue-500 focus:ring-2 focus:ring-blue-500 transition text-sm"
            >
              <option value="">Ano</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
            </select>
            <select
              value={filtroPreco}
              onChange={(e) => {
                setFiltroPreco(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full hover:border-blue-500 focus:ring-2 focus:ring-blue-500 transition text-sm"
            >
              <option value="">Preço</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </div>
        </div>

        {/* 🔹 Grid de pacotes */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-8">
            {[...Array(cardsPerPage)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : currentCards.length > 0 ? (
          <>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <AnimatePresence>
                {currentCards.map((pacote, index) => (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    layout
                    exit={{ opacity: 0, y: 20 }}
                  >
                    <CardPacote {...pacote} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* 🔹 Paginação */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-4">
                <div
                  className="flex gap-2 flex-nowrap overflow-x-auto px-2"
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: "smooth" }); // 🔹 Volta para o topo
                      }}
                      className={`min-w-[44px] min-h-[44px] flex items-center justify-center px-3 py-2 rounded-md border text-sm sm:text-base transition
                        ${
                          currentPage === page
                            ? "bg-blue-500 text-white border-blue-500 shadow-md"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                        }
                        active:shadow-inner
                      `}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              </div>
            )}


          </>
        ) : (
          <p className="col-span-full text-center text-gray-500 pb-16">
            Nenhum pacote encontrado.
          </p>
        )}
      </div>
    </section>
  );
}

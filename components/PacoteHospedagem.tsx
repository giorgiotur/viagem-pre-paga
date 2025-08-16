"use client";

import { useState, useRef } from "react";
import { FaBed, FaConciergeBell, FaCalendarCheck, FaCalendarTimes } from "react-icons/fa";

interface Hospedagem {
  nome: string;
  descricao: string;
  imagens: string[];
  regime: string;
  acomodacao: string;
  checkin: string;
  checkout: string;
}

interface PacoteHospedagemProps {
  hospedagem: Hospedagem;
}

export default function PacoteHospedagem({ hospedagem }: PacoteHospedagemProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const formatarData = (data: string) => {
    const d = new Date(data);
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const width = scrollRef.current.clientWidth;
    const index = Math.round(scrollLeft / width);
    setActiveIndex(index);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-lg font-bold mb-4">Detalhes da Hospedagem</h2>

      {/* Carrossel */}
      {hospedagem.imagens && hospedagem.imagens.length > 0 && (
        <>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="w-full overflow-x-auto flex gap-2 snap-x snap-mandatory rounded-lg mb-2 scrollbar-hide scroll-smooth"
          >
            {hospedagem.imagens.map((img, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-[500px] snap-center rounded-lg overflow-hidden"
              >
                <img
                  src={img}
                  alt={`Imagem ${index + 1} - ${hospedagem.nome}`}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
            ))}
          </div>

          {/* Indicadores */}
          <div className="flex justify-center gap-2 mb-4">
            {hospedagem.imagens.map((_, index) => (
              <span
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === activeIndex ? "bg-blue-600" : "bg-gray-300"
                }`}
              ></span>
            ))}
          </div>
        </>
      )}

      {/* Nome e Descrição */}
      <h3 className="text-xl font-semibold">{hospedagem.nome}</h3>
      <p className="text-gray-600 mt-1">{hospedagem.descricao}</p>

      {/* Informações adicionais */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center gap-2">
          <FaConciergeBell className="text-blue-500" />
          <span><strong>Regime:</strong> {hospedagem.regime}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaBed className="text-green-500" />
          <span><strong>Acomodação:</strong> {hospedagem.acomodacao}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaCalendarCheck className="text-purple-500" />
          <span><strong>Check-in:</strong> {formatarData(hospedagem.checkin)}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaCalendarTimes className="text-red-500" />
          <span><strong>Check-out:</strong> {formatarData(hospedagem.checkout)}</span>
        </div>
      </div>
    </div>
  );
}

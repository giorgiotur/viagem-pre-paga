"use client";
import Link from "next/link";
import { FaPlane, FaStickyNote } from "react-icons/fa";
import { useEffect, useState } from "react";

interface CardPacoteProps {
  imagem: string;
  destino: string;
  hotel: string;
  data: string;
  duracao: string;
  parcelas: number;
  valorParcela: number;
  formaPagamento: string;
  detalhesPagamento?: string;
  linkMaisInfo?: string; // agora é opcional
}

export default function CardPacote({
  imagem,
  destino,
  hotel,
  data,
  duracao,
  parcelas,
  valorParcela,
  formaPagamento,
  detalhesPagamento = "",
  linkMaisInfo = "#", // fallback padrão
}: CardPacoteProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col border border-gray-200 
      transition-all duration-300 hover:shadow-xl hover:scale-[1.02]
      transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} 
      transition-opacity transition-transform ease-out duration-700`}
    >
      {/* Imagem de fundo */}
      <div
        className="h-48 bg-cover bg-center"
        style={{ backgroundImage: `url(${imagem})` }}
      ></div>

      {/* Conteúdo central */}
      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-bold text-gray-900 mb-1">{destino}</h2>
        <h4 className="text-sm text-gray-600 mb-3">{hotel}</h4>

        <div className="flex flex-wrap gap-3 text-sm text-gray-700 mb-4">
          <p className="flex items-center gap-2">
            <FaPlane className="text-primary" /> {data}
          </p>
          <p className="flex items-center gap-2">
            <FaStickyNote className="text-primary" /> {duracao}
          </p>
        </div>

        <div className="relative text-gray-800">
          <p className="text-lg font-semibold">
            {parcelas}x de R${" "}
            <span>
              {valorParcela.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
              })}
            </span>
          </p>
          <small className="block mt-2 mb-1 text-center text-xs text-gray-500">
            no <b>{formaPagamento}</b> {detalhesPagamento}
          </small>
        </div>
      </div>

      {/* Rodapé */}
      <div className="p-4 mt-auto">
        <Link
          href={linkMaisInfo}
          target="_blank"
          className="block w-full bg-orange-500 hover:bg-orange-600 text-white text-center font-semibold py-2 rounded-md shadow-sm transition-all duration-200 hover:scale-[1.02]"
        >
          Ver Mais
        </Link>
      </div>
    </div>
  );
}

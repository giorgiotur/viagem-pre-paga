"use client";

import { FaMapMarkerAlt, FaCalendarAlt, FaTag } from "react-icons/fa";
import { MdAirplanemodeActive } from "react-icons/md";
import { BsPeopleFill } from "react-icons/bs";

interface PacoteHeaderProps {
  destino: string;
  periodo: string;
  melhorPreco?: boolean;
  subtitulo?: string;
  vagas?: number; // 🔹 vem da API
}

export default function PacoteHeader({
  destino,
  periodo,
  melhorPreco = false,
  subtitulo,
  vagas,
}: PacoteHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 bg-white p-4 rounded-lg shadow-md">
      {/* Informações principais */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <FaMapMarkerAlt className="text-orange-500" />
          {destino}
        </h1>

        {subtitulo && (
          <p className="text-gray-700 text-sm flex items-center gap-2">
            <MdAirplanemodeActive className="text-blue-500" />
            {subtitulo}
          </p>
        )}

        <p className="text-gray-600 flex items-center gap-2">
          <FaCalendarAlt className="text-blue-500" />
          Saída no período de {periodo}
        </p>

        {typeof vagas === "number" && (
          <p className="text-gray-600 flex items-center gap-2">
            <BsPeopleFill className="text-blue-500" />
            {vagas} vagas disponíveis
          </p>
        )}
      </div>

      {/* Selo "Melhor Preço" */}
      {melhorPreco && (
        <div className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-3 rounded-lg shadow-lg animate-bounce">
          <FaTag className="text-xl" />
          <span className="font-bold uppercase tracking-wide">Melhor Preço</span>
        </div>
      )}
    </div>
  );
}

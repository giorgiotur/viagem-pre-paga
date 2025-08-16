"use client";

import { Bed, Coffee, Luggage, Plane } from "lucide-react";

interface PacoteDetalhesProps {
  hospedagem: string; // Nome do hotel
}

export default function PacoteDetalhes({ hospedagem }: PacoteDetalhesProps) {
  const detalhes = [
    { texto: "Passagem Aérea - ida e volta", icone: <Plane className="w-6 h-6 text-orange-500" /> },
    { texto: "Bagagem de Mão - 10 kg", icone: <Luggage className="w-6 h-6 text-gray-600" /> },
    { texto: `5 diárias no ${hospedagem}`, icone: <Bed className="w-6 h-6 text-green-600" /> },
    { texto: "Café da Manhã incluso", icone: <Coffee className="w-6 h-6 text-yellow-600" /> },
  ];

  return (
    <div className="bg-gray-50 rounded-lg p-4 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Detalhes do Pacote</h2>
      <ul className="space-y-3">
        {detalhes.map((item, index) => (
          <li key={index} className="flex items-center gap-3 text-gray-700">
            {item.icone}
            <span>{item.texto}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useState } from "react";

interface PacotePrecoProps {
  valorTotal: string; // Ex: "R$ 3.210,00" (já formatado)
  whatsappLink: string;
}

export default function PacotePreco({
  valorTotal,
  whatsappLink,
}: PacotePrecoProps) {
  const [parcelamento, setParcelamento] = useState<{
    qtd: number;
    valorParcela: number; // agora é número
    vencimento: string;
  } | null>(null);

  const calcularParcelamento = async () => {
    try {
      // 🔁 Exemplo simulado, substitua depois pela sua API real
      const data = {
        qtdParcelas: 7,
        valorParcela: 157.14,
        vencimentoFormatado: "06/09",
      };

      setParcelamento({
        qtd: data.qtdParcelas,
        valorParcela: data.valorParcela,
        vencimento: data.vencimentoFormatado,
      });
    } catch (error) {
      setParcelamento(null);
    }
  };

  // ✅ Formatador em real
  const formatarReal = (valor: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
    }).format(valor);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center space-y-6">
      {/* Preço */}
      <div className="border-b border-gray-200 pb-4 w-full">
        <div className="flex flex-col items-center">
          <span className="text-sm text-gray-500 uppercase tracking-wide">
            A partir
          </span>
          <span className="text-4xl font-extrabold text-blue-700">
            {valorTotal}
          </span>
          <span className="text-xs text-gray-400">(taxas inclusas)</span>

          {/* Informações adicionais */}
          <p className="text-sm text-gray-600 mt-1">
            Valor por pessoa em apartamento duplo.
          </p>

          <p className="text-sm text-green-700 font-semibold mt-1">
            Parcelamento sem consulta ao SPC/Serasa ✅
          </p>
        </div>
      </div>

      {/* Botões */}
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <button
          onClick={calcularParcelamento}
          className="flex-1 bg-blue-600 text-white font-semibold px-4 py-3 rounded-xl shadow-md hover:bg-blue-700 hover:scale-105 transition"
        >
          📊 Calcular Parcelamento
        </button>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-green-600 text-white font-semibold px-4 py-3 rounded-xl shadow-md hover:bg-green-700 hover:scale-105 transition text-center"
        >
          💬 Reservar no WhatsApp
        </a>
      </div>

      {/* Resultado do parcelamento */}
      {parcelamento && (
        <div className="w-full bg-blue-50 border border-blue-200 text-blue-900 p-4 rounded-xl text-sm space-y-2 mt-2 relative">
          <button
            onClick={() => setParcelamento(null)}
            className="absolute top-2 right-2 text-blue-900 hover:text-red-600 text-xs font-bold"
            title="Fechar"
          >
            ❌
          </button>

          <p className="font-medium">
            📅 Parcelamento em {parcelamento.qtd}x meses até a viagem:
          </p>
          <p>
            💳 {parcelamento.qtd}x de {formatarReal(parcelamento.valorParcela)} no Boleto Bancário
          </p>
          <p>📆 1ª parcela com vencimento em {parcelamento.vencimento}</p>
        </div>
      )}


      {/* Observação */}
      <p className="text-xs text-gray-400 italic">
        * Valores sujeitos a alteração sem aviso prévio. Vagas limitadas.
      </p>
    </div>
  );
}

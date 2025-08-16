"use client";

import Image from "next/image";
import { FaPlane } from "react-icons/fa";

interface Trecho {
  numero: string;
  data: string;
  origem: string;
  destino: string;
  saida: string;
  chegada: string;
  duracao: string;
  direto: boolean;
  cia: string;
  logo: string;
  bagagem: string;
  classe: string;
  familia: string;
  status: string;
}

interface PacoteVooTabelaProps {
  trechos?: {
    ida?: Trecho[];
    volta?: Trecho[];
  };
}

export default function PacoteVooTabela({ trechos }: PacoteVooTabelaProps) {
  const todosTrechos = [
    ...(trechos?.ida?.map((t) => ({ ...t, tipo: "Ida" })) || []),
    ...(trechos?.volta?.map((t) => ({ ...t, tipo: "Volta" })) || []),
  ];

  const formatarData = (data: string) => {
    const d = new Date(data);
    return d.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  if (todosTrechos.length === 0) {
    return (
      <p className="text-gray-500 italic mt-4">
        Nenhuma informação de voo disponível no momento.
      </p>
    );
  }

  return (
    <>
      <h2 className="text-lg font-bold mb-4">Detalhes do Aéreo</h2>
      <div className="mt-6">
        {/* Tabela para desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
                <th className="text-left px-4 py-2">Tipo</th>
                <th className="text-center px-4 py-2">Companhia</th>
                <th className="text-center px-4 py-2">Data</th>
                <th className="text-center px-4 py-2" colSpan={3}>
                  Rota
                </th>
                <th className="text-left px-4 py-2">Bagagem</th>
              </tr>
            </thead>
            <tbody>
              {todosTrechos.map((trecho, idx) => {
                const [origemCidade, origemIATA] = trecho.origem.split(",").map((s) => s.trim());
                const [destinoCidade, destinoIATA] = trecho.destino.split(",").map((s) => s.trim());

                return (
                  <tr
                    key={idx}
                    className="hover:bg-gray-50 transition-colors border-b border-gray-100"
                  >
                    {/* Tipo */}
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-semibold ${
                          trecho.tipo === "Ida"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {trecho.tipo}
                      </span>
                    </td>

                    {/* Companhia */}
                    <td className="px-4 py-2">
                      {trecho.logo && (
                        <Image src={trecho.logo} alt={trecho.cia} width={80} height={80} />
                      )}
                    </td>

                    {/* Data */}
                    <td className="px-4 py-2 text-center">{formatarData(trecho.data)}</td>

                    {/* Origem */}
                    <td className="px-4 py-2 text-center">
                      <div className="font-semibold">{origemCidade}</div>
                      <div className="text-gray-500 text-sm">{origemIATA}</div>
                      <div className="text-xs text-gray-400">{trecho.saida}</div>
                    </td>

                    {/* Ícone e linha */}
                    <td className="px-4 py-2 text-center">
                      <div className="flex flex-col items-center">
                        <FaPlane
                          className={`mb-1 ${
                            trecho.tipo === "Ida" ? "text-blue-700" : "text-green-700"
                          }`}
                        />
                        <div className="flex items-center w-full">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <div className="flex-1 h-0.5 bg-gray-300"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                        </div>
                      </div>
                    </td>

                    {/* Destino */}
                    <td className="px-4 py-2 text-left">
                      <div className="font-semibold">{destinoCidade}</div>
                      <div className="text-gray-500 text-sm">{destinoIATA}</div>
                      <div className="text-xs text-gray-400">{trecho.chegada}</div>
                    </td>

                    {/* Bagagem */}
                    <td className="px-4 py-2">{trecho.bagagem}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Cards para mobile */}
        <div className="block md:hidden space-y-4">
          {todosTrechos.map((trecho, idx) => {
            const [origemCidade, origemIATA] = trecho.origem.split(",").map((s) => s.trim());
            const [destinoCidade, destinoIATA] = trecho.destino.split(",").map((s) => s.trim());

            return (
              <div
                key={idx}
                className="bg-white rounded-lg shadow p-4 flex flex-col items-center text-center"
              >
                {/* Tipo */}
                <span
                  className={`px-2 py-1 text-xs rounded-full font-semibold mb-2 ${
                    trecho.tipo === "Ida"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {trecho.tipo}
                </span>

                {/* Companhia + Data */}
                <div className="flex flex-col items-center mb-2">
                  {trecho.logo && (
                    <Image src={trecho.logo} alt={trecho.cia} width={50} height={50} className="mb-1" />
                  )}
                  <span className="text-sm text-gray-500">{formatarData(trecho.data)}</span>
                </div>

                {/* Rota */}
                <div className="flex items-center justify-center w-full mb-2">
                  <div className="text-right mr-3">
                    <div className="font-semibold">{origemCidade}</div>
                    <div className="text-gray-500 text-sm">{origemIATA}</div>
                    <div className="text-xs text-gray-400">{trecho.saida}</div>
                  </div>

                  <div className="flex flex-col items-center">
                    <FaPlane
                      className={`mb-1 ${
                        trecho.tipo === "Ida" ? "text-blue-700" : "text-green-700"
                      }`}
                    />
                    <div className="flex items-center w-full">
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      <div className="flex-1 h-0.5 bg-gray-300"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    </div>
                  </div>

                  <div className="text-left ml-3">
                    <div className="font-semibold">{destinoCidade}</div>
                    <div className="text-gray-500 text-sm">{destinoIATA}</div>
                    <div className="text-xs text-gray-400">{trecho.chegada}</div>
                  </div>
                </div>

                {/* Bagagem */}
                <div className="text-sm">{trecho.bagagem}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

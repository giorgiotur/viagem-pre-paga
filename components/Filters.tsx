"use client";

export default function Filters() {
  return (
    <div className="fixed top-[180px] left-0 right-0 z-50 bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto px-4 py-3 grid grid-cols-2 md:grid-cols-4 gap-3">
        <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white">
          <option>Destino</option>
          <option>Buenos Aires</option>
          <option>Maceió</option>
          <option>Porto Seguro</option>
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white">
          <option>Mês</option>
          <option>Janeiro</option>
          <option>Fevereiro</option>
          <option>Março</option>
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white">
          <option>Ano</option>
          <option>2025</option>
          <option>2026</option>
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white">
          <option>Preço</option>
          <option>Menor preço</option>
          <option>Maior preço</option>
        </select>
      </div>
    </div>
  );
}

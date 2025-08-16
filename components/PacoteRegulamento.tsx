"use client";

interface PacoteRegulamentoProps {
  regras: string[];
}

export default function PacoteRegulamento({ regras }: PacoteRegulamentoProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <details className="group">
        <summary className="text-lg font-bold mb-3 cursor-pointer list-none flex justify-between items-center">
          Regulamento
          <span className="transition-transform duration-300 group-open:rotate-180">
            ▼
          </span>
        </summary>

        <div className="mt-3 max-h-48 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {regras.map((regra, index) => (
              <li key={index}>{regra}</li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface PacoteGaleriaProps {
  imagens: string[];
}

export default function PacoteGaleria({ imagens }: PacoteGaleriaProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? imagens.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === imagens.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="w-full">
      {/* Container da imagem principal com setas */}
      <div className="relative mb-4">
        <Image
          src={imagens[currentIndex]}
          alt="Imagem principal do pacote"
          width={1200}
          height={800}
          className="w-full h-[300px] md:h-[400px] object-cover rounded-lg"
          priority
        />

        {/* Seta esquerda */}
        <button
          onClick={goToPrevious}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-1 hover:scale-110 transition"
        >
          <ChevronLeftIcon
            className="w-8 h-8 text-white drop-shadow-lg"
            strokeWidth={2.5}
          />
        </button>

        {/* Seta direita */}
        <button
          onClick={goToNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:scale-110 transition"
        >
          <ChevronRightIcon
            className="w-8 h-8 text-white drop-shadow-lg"
            strokeWidth={2.5}
          />
        </button>
      </div>

      {/* Miniaturas */}
      <div className="flex gap-2 overflow-x-auto md:overflow-hidden">
        {imagens.map((img, index) => (
          <div
            key={index}
            className="flex-shrink-0 cursor-pointer w-[80px] md:w-[100px]"
            onClick={() => setCurrentIndex(index)}
          >
            <div
              className={`aspect-[4/3] rounded-lg overflow-hidden border transition-all duration-200 ${
                currentIndex === index
                  ? "border-2 border-blue-500"
                  : "border border-gray-200 hover:border-blue-400"
              }`}
            >
              <Image
                src={img}
                alt={`Miniatura ${index + 1}`}
                width={100}
                height={80}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

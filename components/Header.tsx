"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

export default function Header() {
  const [cidade, setCidade] = useState("Campo Grande");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cidades = ["Campo Grande", "Cuiabá"];

  return (
    <header className="bg-white shadow-none">
      {/* Faixa Superior - Apenas Desktop */}
      <div className="border-none bg-white hidden md:block">
        <div className="container mx-auto flex justify-end items-center h-8 text-sm text-gray-700">
          <a href="#" className="mr-6">
            Televendas <strong>67 4063-9700</strong>
          </a>
          <a href="#">Área do Cliente</a>
        </div>
      </div>

      {/* Linha principal */}
      <div className="container mx-auto flex items-center justify-between h-20 px-4 md:px-0">
        
        {/* Botão hambúrguer - Mobile */}
        <button
          className="md:hidden text-gray-700 text-2xl"
          onClick={() => setMobileMenuOpen(true)}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center justify-center flex-1 md:flex-none">
          <Image
            src="/imagem/logo/logohorizontall.png"
            alt="Viagem Pré-Paga"
            width={200}
            height={55}
            priority
            className="md:w-[250px] md:h-auto"
          />
        </Link>

        {/* Espaço vazio para alinhamento no mobile */}
        <div className="w-6 md:hidden"></div>

        {/* Menu desktop */}
        <nav className="hidden md:flex space-x-8 text-gray-700 text-sm font-medium">
          <a href="/quem-somos" className="hover:text-orange-500">
            Quem Somos
          </a>
          <a href="/pacotes" className="hover:text-orange-500">
            Pacotes
          </a>
        </nav>

        {/* Dropdown desktop */}
        <div className="relative hidden md:flex items-center" style={{ zIndex: 2 }}>
          <div className="inline-block ml-2 relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="p-1 text-gray-700"
            >
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
            {dropdownOpen && (
              <div className="absolute mt-1 bg-white border border-gray-200 shadow-lg rounded dropdown-menu">
                {cidades.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCidade(c);
                      setDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>
          <span className="ml-2 text-sm text-gray-700">
            Saindo de <b>{cidade}</b>
          </span>
        </div>
      </div>

      {/* Menu mobile off-canvas */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50">
          <div className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg p-4">
            {/* Fechar */}
            <button
              className="text-gray-700 text-2xl mb-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>

            {/* Links */}
            <nav className="flex flex-col space-y-4">
              <a href="/quem-somos" className="hover:text-orange-500">
                Quem Somos
              </a>
              <a href="/pacotes" className="hover:text-orange-500">
                Pacotes
              </a>
              <a href="#" className="hover:text-orange-500">
                Área do Cliente
              </a>
            </nav>

            {/* Televendas */}
            <div className="mt-6 border-t pt-4">
              <p className="text-sm text-gray-600">Televendas</p>
              <p className="font-bold">67 4063-9700</p>
            </div>

            {/* Dropdown mobile */}
            <div className="mt-6">
              <span className="block mb-2 text-sm">Saindo de</span>
              <select
                value={cidade}
                onChange={(e) => setCidade(e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 w-full"
              >
                {cidades.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


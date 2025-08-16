// components/Footer.tsx

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";


export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 text-center md:text-left">
        
        {/* Logo e endereço */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold">Viagem Pré-Paga</h2>
          <p className="mt-2 text-sm leading-relaxed">
            Av. Mato Grosso, 1112, Centro <br />
            Campo Grande, MS
          </p>
        </div>

        {/* Links rápidos */}
        <div className="space-y-2">
          <h3 className="text-md font-semibold mb-3">Links Rápidos</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/pacotes" className="hover:underline">Pacotes</a></li>
            <li><a href="/sobre-nos" className="hover:underline">Sobre Nós</a></li>
            <li><a href="/contato" className="hover:underline">Contato</a></li>
          </ul>
        </div>

        {/* Contato */}
        <div className="space-y-3">
          <h3 className="text-md font-semibold mb-3">Fale Conosco</h3>
          <a
            href="https://bit.ly/WhatsRfAquidauana"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full inline-flex items-center justify-center text-xl"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
          </a>
          <p className="mt-2 text-sm break-words">
            Email: contato@viagemprepaga.com
          </p>
        </div>
      </div>

      {/* Direitos autorais */}
      <div className="mt-10 border-t border-white/20 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Viagem Pré-Paga - Todos os direitos reservados.
      </div>
    </footer>
  );
}

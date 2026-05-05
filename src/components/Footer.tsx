import Link from "next/link";
import { Camera, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#F0EFEB] py-20 px-6 md:px-12 rounded-t-[2.5rem] md:rounded-t-[4rem] relative z-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-3xl tracking-widest">ESPAÇO 5•21</h3>
          <p className="text-[#A5A58D] text-sm leading-relaxed max-w-sm">
            Entre o passado e o presente, um sabor que faz história. 
            Uma experiência luxuosa imersa na natureza e na gastronomia refinada.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-sans uppercase tracking-widest text-xs text-[#A5A58D] mb-2">
            Contato
          </h4>
          <a href="https://wa.me/5521972325638" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
            <Phone size={18} />
            <span className="text-sm">+55 21 97232-5638</span>
          </a>
          <a href="https://instagram.com/espaco521" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
            <Camera size={18} />
            <span className="text-sm">@espaco521</span>
          </a>
          <div className="flex items-start gap-3 mt-2 text-[#A5A58D]">
            <MapPin size={18} className="shrink-0 mt-0.5" />
            <span className="text-sm">
              Caminho Porto Velho, 521<br />
              Parque Histórico e Arqueológico de Iguassu Velho<br />
              Nova Iguaçu, RJ - 26065-051
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <h4 className="font-sans uppercase tracking-widest text-xs text-[#A5A58D] mb-2">
            Navegação
          </h4>
          <Link href="/" className="text-sm hover:text-white transition-colors">Início</Link>
          <Link href="/eventos" className="text-sm hover:text-white transition-colors">Eventos</Link>
          <Link href="#reservar" className="text-sm hover:text-white transition-colors">Reservas</Link>
        </div>
      </div>
      
      <div className="container mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#A5A58D]">
        <p>&copy; {new Date().getFullYear()} Espaço 5•21. Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <Link href="#" className="hover:text-white transition-colors">Termos de Uso</Link>
          <Link href="#" className="hover:text-white transition-colors">Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}

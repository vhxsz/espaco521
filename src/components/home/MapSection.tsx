"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import SectionReveal from "../ui/SectionReveal";

export default function MapSection() {
  // OpenStreetMap embed — gratuito, sem API key
  const osmEmbedUrl =
    "https://www.openstreetmap.org/export/embed.html?bbox=-43.4782%2C-22.7661%2C-43.4582%2C-22.7461&layer=mapnik&marker=-22.7561%2C-43.4682";

  return (
    <section className="py-24 bg-[#F0EFEB]">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
              Como Chegar
            </h2>
            <div className="w-20 h-px bg-[#A5A58D] mx-auto opacity-30 mb-4" />
            <p className="font-sans text-[#A5A58D] tracking-widest uppercase text-xs">
              Visite-nos em Nova Iguaçu
            </p>
          </div>
        </SectionReveal>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] border border-black/5"
        >
          {/* Map Container */}
          <div className="h-[400px] md:h-[500px] relative">
            <iframe
              src={osmEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              title="Localização Espaço 5•21"
              loading="lazy"
            />
            {/* Custom pin overlay — OSM marker is basic, so we add a branded overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none">
              <div className="flex flex-col items-center">
                <div className="bg-[#1A1A1A] text-white px-4 py-1.5 rounded-xl text-xs font-sans mb-1 shadow-lg whitespace-nowrap">
                  Espaço 5•21
                </div>
                <MapPin size={32} className="text-[#1A1A1A] fill-[#F0EFEB]" />
              </div>
            </div>
          </div>

          {/* Info Area Below Map */}
          <div className="p-8 md:p-14 bg-white flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-2xl md:text-3xl text-[#1A1A1A] mb-3">
                Endereço
              </h3>
              <p className="font-sans text-[#1A1A1A]/60 leading-relaxed text-sm md:text-base max-w-md">
                Caminho Porto Velho, 521
                <br />
                Parque Histórico e Arqueológico de Iguassu Velho
                <br />
                Nova Iguaçu, RJ - 26065-051
              </p>
            </div>

            <a
              href="https://www.google.com/maps/dir//Espa%C3%A7o+5%E2%80%A221+-+Caminho+Porto+Velho,+521,+Nova+Igua%C3%A7u+-+RJ"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-10 py-5 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.2em] font-sans hover:bg-[#283618] transition-all duration-500 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
            >
              <Navigation
                size={16}
                className="group-hover:rotate-12 transition-transform"
              />
              Traçar Rota
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

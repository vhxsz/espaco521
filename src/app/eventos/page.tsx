"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import EventSection from "@/components/events/EventSection";
import EventModal from "@/components/events/EventModal";

const eventsData = [
  {
    id: "clube-do-vinho",
    title: "Clube do Vinho",
    description: "Uma imersão enológica guiada por sommeliers renomados. Degustação de rótulos exclusivos harmonizados com a alta gastronomia do nosso chef.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop",
    spots: 38,
    totalSpots: 50
  },
  {
    id: "clube-do-cafe",
    title: "Clube do Café",
    description: "Para os apreciadores do grão perfeito. Workshops de baristas, métodos de extração e degustação de cafés especiais de pequenos produtores.",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop",
    spots: 42,
    totalSpots: 50
  },
  {
    id: "eventos-empresariais",
    title: "Eventos Empresariais",
    description: "Eleve o padrão das suas reuniões e encontros corporativos. Estrutura completa, privacidade e um ambiente que inspira criatividade.",
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=1200&auto=format&fit=crop",
    spots: 15,
    totalSpots: 30
  },
  {
    id: "networking",
    title: "Sessões de Networking",
    description: "Conecte-se com mentes brilhantes em um ambiente sofisticado. Eventos curados para fomentar parcerias estratégicas e trocas valiosas.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
    spots: 45,
    totalSpots: 50
  }
];

export default function EventosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState("");

  const handleOpenModal = (eventTitle: string) => {
    setSelectedEvent(eventTitle);
    setIsModalOpen(true);
  };

  return (
    <>
      <EventModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedEvent={selectedEvent} 
      />

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2500&auto=format&fit=crop"
            alt="Eventos Espaço 5•21"
            className="w-full h-full object-cover scale-105 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#F0EFEB]" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-white/80 mb-6"
          >
            Exclusividade e Conexão
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white max-w-5xl leading-tight mb-8"
          >
            Experiências que conectam, inspiram e transformam.
          </motion.h1>
        </div>
      </section>

      {/* Event Sections */}
      <div className="bg-[#F0EFEB] pb-32">
        {eventsData.map((event, index) => (
          <div key={event.id} className="py-20 md:py-32">
            <EventSection
              id={event.id}
              title={event.title}
              description={event.description}
              image={event.image}
              spots={event.spots}
              totalSpots={event.totalSpots}
              reverse={index % 2 !== 0}
              onSelect={handleOpenModal}
            />
          </div>
        ))}
      </div>
    </>
  );
}

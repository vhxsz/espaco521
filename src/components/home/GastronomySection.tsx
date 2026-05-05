"use client";

import { motion } from "framer-motion";
import { ArrowRight, Utensils, Coffee, Wine } from "lucide-react";
import SectionReveal from "../ui/SectionReveal";

export default function GastronomySection() {
  const items = [
    {
      title: "Café Colonial",
      description: "Uma tradição que desperta os sentidos com sabores artesanais e afetivos.",
      image: "/images/cafecolonial.png",
      category: "Tradição",
      icon: <Coffee size={20} />,
      className: "md:col-span-2 md:row-span-2"
    },
    {
      title: "Alta Gastronomia",
      description: "Onde a técnica encontra a paixão por ingredientes locais.",
      image: "/images/gastronomy.png",
      category: "Bistrô",
      icon: <Utensils size={20} />,
      className: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Carta de Vinhos",
      description: "Rótulos selecionados para harmonizações perfeitas.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop",
      category: "Exclusivo",
      icon: <Wine size={20} />,
      className: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section id="gastronomia" className="py-24 md:py-32 bg-[#F8F7F4] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <SectionReveal>
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-[#6B705C] mb-6 block">
              Arte Culinária
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#1A1A1A] leading-tight">
              Uma jornada gastronômica em cada detalhe.
            </h2>
          </SectionReveal>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }} // Triggers even earlier on mobile
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[800px]"
        >
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
              }}
              className={`group relative overflow-hidden rounded-[2.5rem] bg-white shadow-sm min-h-[400px] md:h-auto ${item.className}`}
            >
              <div className="absolute inset-0 z-0 h-full w-full">
                <motion.img 
                  src={item.image} 
                  alt={item.title} 
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 1.5 }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="absolute inset-0 z-10 p-6 flex flex-col justify-end">
                <div className="bg-black/30 backdrop-blur-[6px] border border-white/10 p-6 md:p-8 rounded-[2rem] transition-all duration-500 group-hover:bg-black/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white">
                      {item.icon}
                    </div>
                    <span className="text-white/70 text-[10px] uppercase tracking-widest font-sans">
                      {item.category}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">
                    {item.title}
                  </h3>
                  
                  <p className="text-white/70 font-sans text-sm max-w-xs mb-6 transform md:translate-y-4 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 opacity-100 translate-y-0">
                    {item.description}
                  </p>

                  <button className="flex items-center gap-2 text-white text-[10px] uppercase tracking-widest font-sans border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-[#1A1A1A] transition-all w-fit">
                    Explorar <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SpaSection() {
  return (
    <section id="spa" className="py-24 md:py-32 bg-[#283618] text-[#F0EFEB] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start z-10">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-sans text-xs tracking-[0.2em] uppercase text-[#A5A58D] mb-6 block"
            >
              Spa & Bem-Estar
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-8"
            >
              Renovação em harmonia <br className="hidden md:block"/> com a natureza.
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[#F0EFEB]/80 font-sans text-base md:text-lg leading-relaxed max-w-xl font-light mb-12"
            >
              Nosso Spa foi desenhado para ser um santuário de quietude. Com tratamentos exclusivos e imersão sensorial, convidamos você a um profundo estado de relaxamento, onde o tempo parece parar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link 
                href="#reservar-spa" 
                className="group flex items-center gap-4 text-sm uppercase tracking-widest font-sans border-b border-[#A5A58D] pb-2 hover:border-[#F0EFEB] transition-colors"
              >
                <span>Conheça os Tratamentos</span>
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Media Content - Parallax/Glassmorphism effect */}
          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[700px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 overflow-hidden rounded-[2.5rem]"
            >
              <img 
                src="/images/spa.png" 
                alt="Spa massage" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Glassmorphism floating card */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute bottom-8 right-8 md:bottom-12 md:-left-16 bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-[2.5rem] max-w-[200px] md:max-w-[280px]"
            >
              <h3 className="font-serif text-xl md:text-2xl mb-3">Imersão Total</h3>
              <p className="font-sans text-xs md:text-sm font-light text-white/80 leading-relaxed">
                Rituais que utilizam elementos naturais da própria região de Iguassu Velho.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MagneticButton from "../ui/MagneticButton";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="/images/herosection.png"
          alt="Espaço 5•21 Chalets"
          className="w-full h-full object-cover"
        />
        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-white/80 mb-6"
        >
          Nova Iguaçu, RJ
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white max-w-4xl leading-tight mb-8"
        >
          {["Desacelere.", "Respire.", "Viva", "o", "5•21."].map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1, 
                delay: 0.2 + (i * 0.1), 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="inline-block mr-[0.2em]"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/90 font-sans text-lg md:text-xl max-w-2xl mb-12 font-light"
        >
          Um refúgio exclusivo combinando chalés de luxo, bem-estar e gastronomia refinada em meio à natureza.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          <MagneticButton strength={0.3} className="flex-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full h-full"
            >
              <Link
                href="#reservar"
                className="block px-10 py-5 bg-white text-[#1A1A1A] hover:bg-[#F0EFEB] transition-all duration-500 font-sans tracking-widest text-[10px] uppercase text-center rounded-full shadow-lg shadow-black/10"
              >
                Reservar Agora
              </Link>
            </motion.div>
          </MagneticButton>
          
          <MagneticButton strength={0.3} className="flex-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full h-full"
            >
              <Link
                href="/eventos"
                className="block px-10 py-5 border border-white/40 text-white hover:bg-white hover:text-[#1A1A1A] transition-all duration-500 font-sans tracking-widest text-[10px] uppercase text-center backdrop-blur-md rounded-full shadow-lg shadow-black/10"
              >
                Explorar Experiências
              </Link>
            </motion.div>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/60 text-xs tracking-widest uppercase font-sans">Descubra</span>
        <div className="w-[1px] h-12 bg-white/30 overflow-hidden relative">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}

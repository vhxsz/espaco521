"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

const carouselImages = [
  "/imagescarrosel/01.jpg",
  "/imagescarrosel/02.jpg",
  "/imagescarrosel/03.jpg",
  "/imagescarrosel/04.jpg",
  "/imagescarrosel/05.jpg",
  "/imagescarrosel/06.jpg",
  "/imagescarrosel/07.jpg",
  "/imagescarrosel/08.jpg",
  "/imagescarrosel/09.jpg",
  "/imagescarrosel/10.jpg",
];

const imageDescriptions = [
  "Chalé de madeira",
  "Sala aconchegante",
  "Jardim com piscina",
  "Interior com lareira",
  "Pônei no campo",
  "Passeio de charrete",
  "Gazebos com cortinas",
  "Piscina e chalés",
  "Salão para eventos",
  "Área de fogueira"
];

export default function ChaletsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const next = () => setActiveIndex((prev) => (prev + 1) % carouselImages.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, activeIndex]);

  return (
    <section id="chales" className="py-24 md:py-32 bg-[#F0EFEB] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-xs tracking-[0.3em] uppercase text-[#6B705C] mb-6 block"
            >
              Galeria de Experiências
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-6xl text-[#1A1A1A] leading-tight"
            >
              A vida em <br /> cada detalhe.
            </motion.h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-2">
              {carouselImages.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-1 transition-all duration-500 rounded-full ${idx === activeIndex ? "w-8 bg-[#1A1A1A]" : "w-2 bg-[#1A1A1A]/10"}`}
                />
              ))}
            </div>
            <p className="font-sans text-xs tracking-widest text-[#1A1A1A]/40 uppercase font-bold">
              {String(activeIndex + 1).padStart(2, '0')} / 10
            </p>
          </div>
        </div>
      </div>

      {/* Main Carousel Experience */}
      <div 
        className="relative px-4 md:px-12 group"
        onMouseEnter={() => setIsAutoPlay(false)}
        onMouseLeave={() => setIsAutoPlay(true)}
      >
        <div className="relative aspect-[4/5] md:aspect-[21/9] w-full overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl touch-none">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 50) prev();
                else if (info.offset.x < -50) next();
              }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <img 
                src={carouselImages[activeIndex]} 
                alt={`Experiência ${activeIndex + 1}`}
                className="w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:bg-black/0 duration-700" />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Overlay - Hidden on Mobile */}
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 hidden md:flex justify-between pointer-events-none">
            <button 
              onClick={prev}
              className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#1A1A1A] transition-all duration-500 pointer-events-auto active:scale-90"
            >
              <ChevronLeft size={32} />
            </button>
            <button 
              onClick={next}
              className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#1A1A1A] transition-all duration-500 pointer-events-auto active:scale-90"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          {/* Floating Label */}
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-20 pointer-events-none">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-white/90 backdrop-blur-xl px-6 py-3 md:px-8 md:py-4 rounded-2xl shadow-2xl border border-white/20"
            >
              <p className="font-sans text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-[#6B705C] mb-1 font-bold">Experiência Exclusiva</p>
              <h4 className="font-serif text-lg md:text-xl text-[#1A1A1A]">{imageDescriptions[activeIndex]}</h4>
            </motion.div>
          </div>
        </div>

        {/* Swipe Hint for Mobile */}
        <div className="flex flex-col items-center mt-6 md:hidden">
          <motion.div 
            animate={{ x: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex items-center gap-2 text-[#1A1A1A]/40"
          >
            <ChevronLeft size={14} />
            <span className="font-sans text-[10px] uppercase tracking-widest">Arraste para o lado</span>
            <ChevronRight size={14} />
          </motion.div>
        </div>

        {/* Thumbnails / Visual Track for Desktop */}
        <div className="hidden lg:flex justify-center gap-4 mt-12">
          {carouselImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative h-20 rounded-2xl overflow-hidden transition-all duration-500 border-2 ${idx === activeIndex ? "w-40 border-[#1A1A1A]" : "w-14 border-transparent opacity-40 hover:opacity-100"}`}
            >
              <img src={img} className="w-full h-full object-cover" alt={`Thumb ${idx + 1}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

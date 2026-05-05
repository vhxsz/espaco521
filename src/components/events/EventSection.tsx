"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";

interface EventSectionProps {
  id: string;
  title: string;
  description: string;
  image: string;
  spots: number;
  totalSpots: number;
  reverse?: boolean;
  onSelect: (eventTitle: string) => void;
}

export default function EventSection({
  id,
  title,
  description,
  image,
  spots,
  totalSpots,
  reverse = false,
  onSelect
}: EventSectionProps) {
  const percentage = Math.round((spots / totalSpots) * 100);
  
  return (
    <section id={id} className={`py-24 md:py-32 ${reverse ? 'bg-white' : 'bg-[#F0EFEB]'} overflow-hidden`}>
      <div className="container mx-auto px-6 md:px-12">
        <div className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          
          <div className="w-full lg:w-1/2 flex flex-col items-start z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight mb-8"
            >
              {title}
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#1A1A1A]/70 font-sans text-base md:text-lg leading-relaxed max-w-xl font-light mb-12"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full max-w-md mb-12"
            >
              <div className="flex justify-between font-sans text-xs uppercase tracking-widest text-[#6B705C] mb-3">
                <span>Vagas Ocupadas</span>
                <span>{spots}/{totalSpots}</span>
              </div>
              <div className="w-full h-[2px] bg-[#DDBEA9]/50 relative">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                  className="absolute top-0 left-0 h-full bg-[#283618]"
                />
              </div>
            </motion.div>

            <div className="flex">
              <MagneticButton strength={0.3}>
                <button 
                  onClick={() => onSelect(title)}
                  className="group flex items-center gap-4 text-sm uppercase tracking-widest font-sans border-b border-[#1A1A1A] pb-2 text-[#1A1A1A] hover:text-[#6B705C] hover:border-[#6B705C] transition-colors"
                >
                  <span>Inscreva-se</span>
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </MagneticButton>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[700px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 overflow-hidden rounded-3xl"
            >
              <img 
                src={image} 
                alt={title} 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

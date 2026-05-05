"use client";

import { motion } from "framer-motion";
import SectionReveal from "../ui/SectionReveal";

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-[#F0EFEB]">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="font-sans text-xs tracking-[0.2em] uppercase text-[#6B705C] mb-6 block"
        >
          Nossa Essência
        </motion.span>
        
        <SectionReveal delay={0.2}>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight mb-10">
            Entre o passado e o presente, <br className="hidden md:block"/>
            um sabor que faz história.
          </h2>
        </SectionReveal>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#1A1A1A]/70 font-sans text-base md:text-lg leading-relaxed max-w-2xl font-light mb-12"
        >
          Localizado no Parque Histórico e Arqueológico de Iguassu Velho, o Espaço 5•21 nasce do desejo de unir a rica herança cultural da região a uma experiência de hospitalidade contemporânea. 
          <br /><br />
          Aqui, cada detalhe é pensado para proporcionar uma pausa genuína. Das acomodações exclusivas à nossa curadoria gastronômica, oferecemos um refúgio para aqueles que buscam desacelerar e reconectar-se com a natureza.
        </motion.p>
      </div>

      {/* Decorative Images Grid */}
      <div className="container mx-auto px-6 md:px-12 mt-12">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:h-[600px]"
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
            }}
            className="w-full h-[250px] md:h-full md:mt-12"
          >
            <img 
              src="/images/nossaessencia1.png" 
              alt="Nossa Essência" 
              className="w-full h-full object-cover rounded-[2rem] md:rounded-[2.5rem] grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.2, ease: "easeOut" } }
            }}
            className="w-full h-[250px] md:h-full md:-mt-12"
          >
            <img 
              src="/images/nossaessencia2.png" 
              alt="Nossa Essência 2" 
              className="w-full h-full object-cover rounded-[2rem] md:rounded-[2.5rem] grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.4, ease: "easeOut" } }
            }}
            className="w-full h-[250px] md:h-full md:mt-24"
          >
            <img 
              src="/images/gastronomy.png" 
              alt="Café detail" 
              className="w-full h-full object-cover rounded-[2rem] md:rounded-[2.5rem] grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

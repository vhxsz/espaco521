"use client";

import { motion } from "framer-motion";

export default function ExperienceSection() {
  return (
    <section className="relative py-48 md:py-64 bg-[#1A1A1A] text-[#F0EFEB] overflow-hidden">
      {/* Background with parallax effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2500&auto=format&fit=crop" 
          alt="Forest background" 
          className="w-full h-full object-cover opacity-30"
        />
      </motion.div>

      <div className="relative z-10 container mx-auto max-w-5xl px-6">
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="font-serif text-3xl md:text-5xl lg:text-7xl leading-snug md:leading-tight"
        >
          O luxo moderno não é sobre o que você possui. <br className="hidden md:block"/>
          <span className="text-[#A5A58D] italic">É sobre onde você escolhe estar.</span>
        </motion.p>
      </div>
    </section>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useState, useEffect } from "react";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedEvent: string;
}

export default function EventModal({ isOpen, onClose, selectedEvent }: EventModalProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-[#F0EFEB] rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="p-8">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors"
              >
                <X size={24} />
              </button>
              
              <h3 className="font-serif text-3xl text-[#1A1A1A] mb-2">Inscrição</h3>
              <p className="font-sans text-sm text-[#1A1A1A]/70 mb-8">
                Reserve sua vaga para experiências exclusivas.
              </p>
              
              <form className="flex flex-col gap-5">
                <div>
                  <label htmlFor="event" className="block font-sans text-xs uppercase tracking-widest text-[#6B705C] mb-2">Evento</label>
                  <input 
                    type="text" 
                    id="event" 
                    readOnly 
                    value={selectedEvent}
                    className="w-full bg-white/50 border border-[#A5A58D]/30 px-4 py-3 rounded-2xl font-sans text-sm text-[#1A1A1A] outline-none"
                  />
                </div>
                
                <div>
                  <label htmlFor="name" className="block font-sans text-xs uppercase tracking-widest text-[#6B705C] mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full bg-white border border-[#A5A58D]/30 px-4 py-3 rounded-[1.5rem] font-sans text-sm text-[#1A1A1A] outline-none focus:border-[#283618] transition-colors"
                    placeholder="Seu nome completo"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block font-sans text-xs uppercase tracking-widest text-[#6B705C] mb-2">E-mail</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      className="w-full bg-white border border-[#A5A58D]/30 px-4 py-3 rounded-[1.5rem] font-sans text-sm text-[#1A1A1A] outline-none focus:border-[#283618] transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block font-sans text-xs uppercase tracking-widest text-[#6B705C] mb-2">Telefone</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full bg-white border border-[#A5A58D]/30 px-4 py-3 rounded-[1.5rem] font-sans text-sm text-[#1A1A1A] outline-none focus:border-[#283618] transition-colors"
                      placeholder="(21) 90000-0000"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block font-sans text-xs uppercase tracking-widest text-[#6B705C] mb-2">Mensagem (Opcional)</label>
                  <textarea 
                    id="message" 
                    rows={3}
                    className="w-full bg-white border border-[#A5A58D]/30 px-4 py-3 rounded-[1.5rem] font-sans text-sm text-[#1A1A1A] outline-none focus:border-[#283618] transition-colors resize-none"
                    placeholder="Alguma observação ou restrição alimentar?"
                  />
                </div>
                
                <button 
                  type="button"
                  onClick={onClose}
                  className="mt-4 w-full bg-[#1A1A1A] text-white py-4 font-sans text-sm uppercase tracking-widest hover:bg-[#283618] transition-colors rounded-[2rem]"
                >
                  Confirmar Inscrição
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

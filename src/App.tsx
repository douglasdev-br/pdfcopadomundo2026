/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useEffect, useState } from "react";

// Background Particles Component
const Particles = () => {
  const [particles, setParticles] = useState<{ id: number; left: string; top: string; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate particles only on the client to avoid hydration mismatch
    const generated = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-[#FFC928] rounded-full"
          style={{ left: p.left, top: p.top }}
          animate={{
            y: [0, -100],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg relative font-sans selection:bg-primary/30">
      <Particles />

      {/* TOP MARQUEE BAR */}
      <div className="bg-primary text-black py-2 sticky top-0 z-50 overflow-hidden shrink-0 border-b-2 border-[#cc9b14]/50">
        <div className="animate-marquee gap-8 pr-8">
          {/* We create a long list so it loops smoothly */}
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="font-bold text-xs md:text-sm tracking-[0.15em] uppercase whitespace-nowrap">
              ⚽ É o fim da Copa, aproveite ⚽ 74% DE DESCONTO ATÉ O FIM DA COPA
            </span>
          ))}
        </div>
      </div>

      {/* SECOND PROOF BAR */}
      <div className="bg-black py-2.5 border-b border-white/5 flex items-center justify-center text-xs md:text-sm text-gray-300 gap-2.5 font-medium z-40 relative px-4 text-center">
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
        </span>
        <span className="shrink-0">🔥</span>
        <span><strong className="text-white font-semibold">3.800 pessoas</strong> já garantiram o Pack — oferta por tempo limitado</span>
      </div>

      {/* MAIN HERO SECTION */}
      <main className="relative z-10 container mx-auto px-6 pt-12 pb-24 md:pt-24 min-h-[calc(100vh-100px)] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center max-w-7xl mx-auto">
          
          {/* LEFT COLUMN: 3D ALBUM MOCKUP (Mobile First -> Appears on top) */}
          <div className="relative w-full max-w-md mx-auto order-1 lg:order-1 perspective-1000">
            {/* Glow Behind Mockup */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[100px] rounded-full pointer-events-none"
            />

            {/* 3D Book Container / Uploaded Image */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 group"
            >
              {/* Fallback info when image is missing */}
              <div className="absolute inset-0 bg-card flex flex-col items-center justify-center p-6 text-center z-0">
                <span className="text-3xl mb-4">📸</span>
                <p className="text-gray-400 font-medium font-sans">Faça o upload da sua imagem na pasta <strong className="text-white">public</strong> com o nome <strong className="text-primary">capa.jpg</strong></p>
              </div>

              {/* The User Image */}
              <img 
                src="https://i.imgur.com/Oc5Jnob.png" 
                alt="Pack Figurinhas Copa do Mundo 2026" 
                className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  // Hide image if it fails to load so the fallback text is visible
                  (e.target as HTMLImageElement).style.opacity = '0';
                }}
                onLoad={(e) => {
                  (e.target as HTMLImageElement).style.opacity = '1';
                }}
              />
              
              {/* Glossy reflection overlay to keep the premium feel */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 z-20 pointer-events-none mix-blend-overlay"></div>
            </motion.div>

            {/* Circular Offer Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 12 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 15 }}
              className="absolute -top-4 -right-4 md:-top-8 md:-right-8 w-28 h-28 md:w-36 md:h-36 bg-primary rounded-full flex flex-col items-center justify-center text-black shadow-[0_10px_30px_rgba(255,201,40,0.4)] z-20 border-4 border-bg hover:scale-105 transition-transform duration-300"
            >
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest leading-none mb-0.5">Oferta</span>
              <span className="text-4xl md:text-5xl font-heading font-black leading-none tracking-tighter">74%</span>
              <span className="text-xs md:text-sm font-black uppercase tracking-widest leading-none mt-1">OFF</span>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: TEXT AND CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-2 lg:order-2 flex flex-col"
          >
            {/* Top Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs md:text-sm font-bold tracking-widest uppercase">
                Copa do Mundo 2026
              </span>
            </div>

            {/* Hero Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-black leading-[1.1] tracking-tight mb-6">
              <span className="text-white block drop-shadow-md">Figurinhas Completas</span>
              <span className="text-primary block drop-shadow-[0_0_15px_rgba(255,201,40,0.15)]">48 Seleções em PDF</span>
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-lg md:text-xl font-medium mb-10 max-w-xl leading-relaxed">
              O pack definitivo da Copa 2026 — todas as seleções, alta resolução, pronto para imprimir. Acesso liberado na hora.
            </p>

            {/* Benefits Bento Grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 mb-10 max-w-xl">
              {[
                { icon: "⚡", text: "Download imediato" },
                { icon: "🖨️", text: "Pronto p/ imprimir" },
                { icon: "🌎", text: "48 seleções" },
                { icon: "🔄", text: "Atualizações grátis" }
              ].map((b, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  key={i} 
                  className="bg-card border border-white/5 hover:border-primary/50 transition-colors duration-300 rounded-xl px-4 py-3.5 flex items-center gap-3 backdrop-blur-sm shadow-xl"
                >
                  <span className="text-xl md:text-2xl drop-shadow-md">{b.icon}</span>
                  <span className="text-xs md:text-sm font-semibold text-gray-200">{b.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Pricing */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mb-8 p-6 bg-card border border-white/5 rounded-2xl relative overflow-hidden max-w-xl"
            >
              {/* Subtle background glow for price card */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[40px] rounded-full pointer-events-none"></div>
              
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <span className="text-xs md:text-sm font-bold uppercase tracking-widest">De</span>
                  <span className="line-through text-lg font-medium">R$ 29,90</span>
                </div>
                <div className="flex items-end gap-3 text-primary">
                  <span className="text-sm md:text-base font-bold uppercase tracking-widest mb-2 relative top-1 md:top-0">Por apenas</span>
                  <span className="text-6xl md:text-7xl font-heading font-black leading-none tracking-tighter drop-shadow-[0_0_20px_rgba(255,201,40,0.2)]">
                    R$ 17,99
                  </span>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="max-w-xl w-full"
            >
              <motion.a
                href="https://paylume.fans/c/figurinhas"
                whileHover={{ scale: 1.02, boxShadow: "0 0 35px rgba(255, 201, 40, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-5 md:py-6 bg-primary text-black rounded-2xl font-black text-lg md:text-xl flex items-center justify-center gap-3 uppercase tracking-wide transition-all duration-300 relative overflow-hidden group shadow-[0_0_20px_rgba(255,201,40,0.2)]"
              >
                {/* Button Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12"></div>
                
                <span className="text-2xl relative z-10 animate-bounce">⚡</span>
                <span className="relative z-10">ADQUIRIR PDF</span>
              </motion.a>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-8 mt-8 max-w-xl"
            >
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400 font-medium whitespace-nowrap">
                <span>🔒</span> Pagamento seguro
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400 font-medium whitespace-nowrap">
                <span>📥</span> Acesso imediato
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400 font-medium whitespace-nowrap">
                <span>✅</span> 7 dias de garantia
              </div>
            </motion.div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}

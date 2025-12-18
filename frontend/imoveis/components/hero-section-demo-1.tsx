"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function HeroSectionOne() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 -z-20 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />
      
      {/* Background Image with Parallax Effect */}
      <motion.div 
        className="fixed inset-0 -z-10 overflow-hidden"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Image
          src="/mod.jpg"
          alt="Background"
          fill
          quality={100}
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
      </motion.div>

      {/* Animated Grid Pattern */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      {/* Floating Orbs */}
      <motion.div
        className="fixed left-1/4 top-1/4 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="fixed right-1/4 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-purple-500/20 blur-[120px]"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-center">
        <Navbar />
        
        {/* Enhanced Border Lines with Glow */}
        <div className="absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-transparent via-blue-500/50 to-transparent">
          <motion.div 
            className="absolute top-0 h-40 w-px bg-gradient-to-b from-blue-400 via-blue-500 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            animate={{ y: [0, 200, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="absolute inset-y-0 right-0 h-full w-px bg-gradient-to-b from-transparent via-blue-500/50 to-transparent">
          <motion.div 
            className="absolute top-0 h-40 w-px bg-gradient-to-b from-blue-400 via-blue-500 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            animate={{ y: [0, 200, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent">
          <motion.div 
            className="absolute left-0 h-px w-40 bg-gradient-to-r from-blue-400 via-blue-500 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            animate={{ x: [0, 200, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="px-4 py-10 md:py-20">
          {/* Enhanced Heading with Gradient Text */}
          <h1 className="relative z-10 mx-auto max-w-4xl text-center text-3xl font-bold md:text-5xl lg:text-7xl">
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              {"O imóvel que você procura está aqui!"
                .split(" ")
                .map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mr-2 inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
            </span>
          </h1>

          {/* Enhanced Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mx-auto max-w-xl py-6 text-center text-lg font-normal text-blue-100/80 md:text-xl"
          >
            Wilson Daros, as melhores oportunidades de imóveis em Cerquilho.
          </motion.p>

          {/* Enhanced Buttons with Hover Effects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-60 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/50 transition-all duration-300"
            >
              <span className="relative z-10">Explorar Imóveis</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-400"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-60 overflow-hidden rounded-xl border-2 border-blue-400/30 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-blue-400/50 hover:bg-white/10"
            >
              <span className="relative z-10">Falar com Corretor</span>
            </motion.button>
          </motion.div>

          {/* Enhanced Card with Property Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mt-20 rounded-3xl border border-blue-500/20 bg-gradient-to-br from-slate-900/80 to-slate-800/80 p-6 shadow-2xl shadow-blue-500/10 backdrop-blur-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Destaques em Cerquilho</h3>
              <span className="rounded-full bg-blue-500/20 px-4 py-1 text-sm text-blue-300">Novos</span>
            </div>
            
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-xl border border-blue-500/20 bg-slate-800/50 p-4 transition-all duration-300 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <div className="mb-3 h-32 w-full rounded-lg bg-gradient-to-br from-blue-900/40 to-purple-900/40" />
                  <h4 className="mb-1 font-semibold text-white">Casa {item}</h4>
                  <p className="text-sm text-blue-200/60">3 quartos • 2 banheiros</p>
                  <p className="mt-2 text-lg font-bold text-blue-400">R$ {(item * 350000).toLocaleString('pt-BR')}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-12 grid grid-cols-3 gap-8"
          >
            {[
              { value: "500+", label: "Imóveis" },
              { value: "98%", label: "Satisfação" },
              { value: "15+", label: "Anos" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-3xl font-bold text-white md:text-4xl">{stat.value}</h3>
                <p className="mt-1 text-sm text-blue-200/60">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

const Navbar = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex w-full items-center justify-between border-b border-t border-blue-500/20 bg-slate-900/30 px-6 py-5 backdrop-blur-xl"
    >
      <motion.div 
        className="flex items-center gap-3"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <motion.div 
          className="relative size-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/50"
          animate={{ 
            rotate: isHovered ? 360 : 0,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-1 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
        </motion.div>
        <h1 className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-xl font-bold text-transparent md:text-2xl">
          WILSON DAROS
        </h1>
      </motion.div>

    </motion.nav>
  );
};
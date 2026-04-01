"use client";

import Link from "next/link";
import { notaOnGradient } from "@/styles/gradients";

export default function Hero() {
  return (
    <section
      className="relative w-full pt-32 pb-20 md:pt-40 md:pb-32 flex flex-col items-center justify-center px-6"
      style={{
        background: notaOnGradient.hero,
      }}
    >
      <div className="max-w-4xl text-center text-white">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] mb-6">
          Estudar com método
          <span className="block font-semibold mt-1">muda tudo.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 font-light leading-relaxed">
          Preparação para ENEM, vestibulares, concursos e reforço escolar 
          com foco, constância e <span className="text-white font-medium">resultado real.</span>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* BOTÃO: COMEÇAR AGORA */}
          <Link 
            href="/captura" 
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-green-950 font-semibold shadow-lg hover:bg-emerald-50 hover:scale-105 transition-all duration-300 text-center"
          >
            Começar agora
          </Link>

          {/* BOTÃO: CONHECER METODOLOGIA */}
          <Link 
            href="/metodo" 
            className="w-full sm:w-auto px-10 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white font-medium hover:bg-white/10 hover:border-white/40 transition-all duration-300 text-center"
          >
            Conhecer metodologia
          </Link>
        </div>
      </div>

      {/* Elemento decorativo sutil */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
    </section>
  );
}
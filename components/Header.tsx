"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-emerald-50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#0f3d2e] rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-emerald-600 transition-colors">
            N
          </div>
          <span className="text-2xl font-light text-[#0f3d2e] tracking-tight">
            Curso <span className="font-bold">NotaOn</span>
          </span>
        </Link>

        {/* NAVEGAÇÃO */}
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            href="/" 
            className={`text-sm font-medium transition-colors ${pathname === "/" ? "text-emerald-600" : "text-[#0f3d2e] hover:text-emerald-600"}`}
          >
            Início
          </Link>
          <Link 
            href="/metodo" 
            className="text-sm font-medium text-[#0f3d2e] hover:text-emerald-600 transition-colors"
          >
            Método
          </Link>
          <Link 
            href="/contato" 
            className="text-sm font-medium text-[#0f3d2e] hover:text-emerald-600 transition-colors"
          >
            Suporte
          </Link>
        </nav>

        {/* BOTÃO DE AÇÃO */}
        <div className="flex items-center gap-4">
          <Link 
            href="/" 
            className="hidden sm:block text-sm font-bold text-[#0f3d2e] hover:opacity-70 transition-opacity"
          >
            Entrar
          </Link>
          <Link 
            href="/" 
            className="bg-[#0f3d2e] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/10"
          >
            Começar Grátis
          </Link>
        </div>
      </div>
    </header>
  );
}
import Link from "next/link";

export default function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="bg-[#f8faf9] border-t border-emerald-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* SOBRE */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[#0f3d2e] font-bold text-lg mb-4">Curso NotaOn</h3>
            <p className="text-[#355f52] leading-relaxed max-w-sm">
              Uma iniciativa social da BrasUX Soluções Tecnológicas para democratizar o acesso ao ensino de alta qualidade no Brasil via tecnologia de ponta e APIs escaláveis.
            </p>
          </div>

          {/* LINKS RÁPIDOS */}
          <div>
            <h4 className="text-[#0f3d2e] font-bold mb-4 text-sm uppercase tracking-widest">Disciplinas</h4>
            <ul className="space-y-3 text-sm text-[#355f52]">
              <li><Link href="/sala-de-aula/matematica" className="hover:text-emerald-600">Matemática</Link></li>
              <li><Link href="/sala-de-aula/fisica" className="hover:text-emerald-600">Física</Link></li>
              <li><Link href="/sala-de-aula/portugues" className="hover:text-emerald-600">Português</Link></li>
              <li><Link href="/sala-de-aula/redacao" className="hover:text-emerald-600">Redação</Link></li>
            </ul>
          </div>

          {/* INSTITUCIONAL */}
          <div>
            <h4 className="text-[#0f3d2e] font-bold mb-4 text-sm uppercase tracking-widest">Tecnologia</h4>
            <ul className="space-y-3 text-sm text-[#355f52]">
              <li><Link href="#" className="hover:text-emerald-600">Documentação API</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Soluções Corporativas</Link></li>
              <li><Link href="/contato" className="hover:text-emerald-600">Contato</Link></li>
            </ul>
          </div>
        </div>

        {/* RODAPÉ FINAL */}
        <div className="border-t border-emerald-200/50 pt-8 flex flex-col md:row items-center justify-between gap-4 text-xs text-[#355f52]/60">
          <p>© {anoAtual} Curso NotaOn - Desenvolvido por BrasUX.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-emerald-600">Termos de Uso</Link>
            <Link href="#" className="hover:text-emerald-600">Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
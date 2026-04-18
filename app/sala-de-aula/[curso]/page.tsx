"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LatexRenderer from "@/components/LatexRenderer";
import Quiz from "@/components/Quiz";
import { getCurso } from "@/lib/api"; // Usando o novo helper centralizado

// --- INTERFACES ---
interface ExercicioAPI {
  id: string;
  pergunta: string;
  opcoes?: string[] | Record<string, string>;
  alternativas?: Record<string, string>;
  resposta_correta: string;
  explicacao: string;
}

interface Aula {
  id: string;
  titulo: string;
  video_id: string;
  teoria: string;
  exercicios?: ExercicioAPI[];
}

interface CursoResponse {
  disciplina: string;
  provider: string;
  data: Aula[];
  status?: string; // Capturando o novo campo de status da API
}

export default function SalaDeAula({ params }: { params: Promise<{ curso: string }> }) {
  const { curso } = use(params);
  
  const [dados, setDados] = useState<CursoResponse | null>(null);
  const [aulaAtivaIndex, setAulaAtivaIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [menuAberto, setMenuAberto] = useState(true);

  useEffect(() => {
    async function carregarDadosDaAPI() {
      try {
        setLoading(true);
        // Chamada via helper que já conhece a rota /v1/cursos/
        const result = await getCurso(curso);
        
        // Verificação de segurança para as novas disciplinas que podem vir vazias
        if (!result.data || !Array.isArray(result.data)) {
          if (result.status === "coming_soon") {
            throw new Error(`O módulo de ${result.disciplina} está em fase de preparação pela equipe BrasUX.`);
          }
          throw new Error("Estrutura de dados inválida ou curso inexistente.");
        }

        setDados(result);
        setErro(null);
      } catch (err: unknown) {
        console.error("🚨 Falha BrasUX-Edu:", err);
        setErro(err instanceof Error ? err.message : "Falha na conexão com o servidor BrasUX");
      } finally {
        setLoading(false);
      }
    }

    if (curso) {
      carregarDadosDaAPI();
    }
  }, [curso]);

  // --- RENDERS DE ESTADO (Loading / Erro) ---
  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#f8faf9]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[#0f3d2e] font-bold animate-pulse tracking-tight uppercase text-xs">Sincronizando BrasUX Cloud...</p>
      </div>
    </div>
  );

  if (erro || !dados || !dados.data.length) return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#f8faf9] p-6">
      <div className="bg-white p-12 rounded-[3rem] border border-slate-200 text-center max-w-xl shadow-xl">
        <div className="text-4xl mb-6">🛰️</div>
        <h1 className="text-2xl font-black text-[#0f3d2e] mb-4">Módulo Indisponível</h1>
        <p className="text-slate-500 font-medium mb-8 leading-relaxed">
          {erro || "Não conseguimos localizar as aulas para este curso no banco de dados."}
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/" className="bg-[#0f3d2e] text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-900 transition-all shadow-lg text-sm">
            Voltar ao Início
          </Link>
          <button onClick={() => window.location.reload()} className="bg-white text-[#0f3d2e] border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all text-sm">
            Tentar Novamente
          </button>
        </div>
      </div>
    </div>
  );

  const aulaAtual = dados.data[aulaAtivaIndex];

  return (
    <div className="flex flex-col h-screen bg-[#f8faf9] text-[#0f3d2e]">
      <Header />
      
      <div className="flex flex-1 overflow-hidden relative">
        {/* Toggle do Menu Lateral */}
        <button 
          onClick={() => setMenuAberto(!menuAberto)}
          className={`absolute top-4 z-50 p-2.5 bg-emerald-600 text-white rounded-r-xl shadow-xl transition-all hover:bg-emerald-700 active:scale-95 ${
            menuAberto ? "left-80" : "left-0"
          }`}
          title={menuAberto ? "Fechar Menu" : "Abrir Menu"}
        >
          {menuAberto ? "❮" : "❯"}
        </button>

        {/* Barra Lateral de Navegação (Menu com scroll personalizado BrasUX) */}
        <aside className={`bg-[#0f3d2e] text-white flex flex-col h-full transition-all duration-500 ease-in-out overflow-hidden shadow-2xl ${
          menuAberto ? "w-80" : "w-0"
        }`}>
          <div className="p-8 border-b border-white/5 w-80">
            <Link href="/" className="text-[10px] opacity-40 hover:opacity-100 mb-6 block tracking-[0.2em] font-black uppercase transition-opacity">
              ← Painel Geral
            </Link>
            <h1 className="text-2xl font-black uppercase leading-tight tracking-tighter">{dados.disciplina}</h1>
            <p className="text-[10px] text-emerald-400 font-bold mt-2 uppercase tracking-widest">{dados.provider}</p>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-3 w-80 scrollbar-hide">
            {dados.data.map((aula, index) => (
              <button
                key={aula.id || `aula-${index}`}
                onClick={() => {
                  setAulaAtivaIndex(index);
                  document.getElementById('main-content')?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full text-left p-5 rounded-2xl transition-all group ${
                  aulaAtivaIndex === index 
                    ? "bg-emerald-600 text-white shadow-lg ring-1 ring-white/20" 
                    : "hover:bg-white/5 text-white/40 hover:text-white"
                }`}
              >
                <div className={`text-[9px] font-black mb-1 uppercase tracking-widest transition-opacity ${
                  aulaAtivaIndex === index ? "opacity-100" : "opacity-50"
                }`}>
                  Capítulo {String(index + 1).padStart(2, '0')}
                </div>
                <div className="font-bold leading-tight group-hover:translate-x-1 transition-transform">
                  {aula.titulo}
                </div>
              </button>
            ))}
          </nav>
        </aside>

        {/* Área de Conteúdo Principal */}
        <main id="main-content" className="flex-1 overflow-y-auto bg-white transition-all duration-300 scroll-smooth">
          <div className="max-w-4xl mx-auto py-16 px-6 lg:px-12">
            
            {aulaAtual ? (
              <>
                <div className="mb-12">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-12 h-1 bg-emerald-500 rounded-full"></span>
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Aula em Vídeo</span>
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-[1.1] tracking-tight text-[#0f3d2e]">
                    {aulaAtual.titulo}
                  </h2>

                  <div className="aspect-video bg-black rounded-[2.5rem] overflow-hidden shadow-2xl mb-16 border-[12px] border-slate-50">
                    <iframe 
                      className="w-full h-full" 
                      src={`https://www.youtube.com/embed/${aulaAtual.video_id}?rel=0&modestbranding=1`} 
                      title={aulaAtual.titulo}
                      allowFullScreen 
                    />
                  </div>
                </div>

                <section className="bg-[#f3faf6] rounded-[3.5rem] p-10 lg:p-16 border border-emerald-50/50 mb-20 shadow-sm">
                  <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
                    <span className="p-2 bg-emerald-100 rounded-xl text-emerald-700 text-sm">📖</span>
                    Material Teórico
                  </h3>
                  <div className="prose-custom">
                    <LatexRenderer content={aulaAtual.teoria} />
                  </div>
                </section>

                {aulaAtual.exercicios && aulaAtual.exercicios.length > 0 ? (
                  <section className="space-y-12 mb-24">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-6 mb-8">
                      <h3 className="text-2xl font-black tracking-tight">Desafios de Fixação</h3>
                      <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-3 py-1 rounded-full uppercase">
                        {aulaAtual.exercicios.length} Questões
                      </span>
                    </div>
                    
                    {aulaAtual.exercicios.map((ex, idx) => {
                      let opcoesNormalizadas: Record<string, string> = {};
                      
                      if (Array.isArray(ex.opcoes)) {
                        ex.opcoes.forEach((val, i) => {
                          const letra = String.fromCharCode(97 + i);
                          opcoesNormalizadas[letra] = val;
                        });
                      } else {
                        opcoesNormalizadas = ex.opcoes || ex.alternativas || {};
                      }

                      return (
                        <Quiz 
                          key={ex.id || `quiz-${idx}`} 
                          exercicio={{
                            pergunta: ex.pergunta,
                            opcoes: opcoesNormalizadas,
                            resposta_correta: ex.resposta_correta,
                            explicacao: ex.explicacao
                          }} 
                        />
                      );
                    })}
                  </section>
                ) : (
                  <div className="p-16 border-2 border-dashed border-slate-100 rounded-[3rem] text-center mb-24 bg-slate-50/50">
                    <div className="text-3xl mb-4">🔬</div>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em]">
                      Atividades Práticas em Processamento
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center justify-center py-40">
                <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
            
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
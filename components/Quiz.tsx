"use client";

import { useState } from "react";
import LatexRenderer from "./LatexRenderer";

// Interface sincronizada com o page.tsx
interface ExercicioProps {
  id?: string;
  pergunta: string;
  // Aceita os dois formatos para evitar o erro de tipagem
  opcoes?: string[] | Record<string, string>;
  alternativas?: Record<string, string>; 
  resposta_correta: string;
  explicacao: string;
}

export default function Quiz({ exercicio }: { exercicio: ExercicioProps }) {
  const [selecionada, setSelecionada] = useState<string | null>(null);
  const [respondido, setRespondido] = useState(false);

  // Normalização das opções: transforma tudo em um array de pares [chave, valor]
  const renderizarOpcoes = () => {
    const data = exercicio.opcoes || exercicio.alternativas;

    if (!data) return [];

    if (Array.isArray(data)) {
      // Se for array ["a) x", "b) y"], extraímos a letra como chave
      return data.map((item) => {
        const letra = item.split(")")[0].trim().toLowerCase();
        return { key: letra, value: item };
      });
    } else {
      // Se for dicionário { "a": "x", "b": "y" }
      return Object.entries(data).map(([key, value]) => ({
        key: key.toLowerCase(),
        value: value,
      }));
    }
  };

  const listaOpcoes = renderizarOpcoes();

  const verificarResposta = () => {
    if (selecionada) setRespondido(true);
  };

  return (
    <div className="mt-12 p-8 border-2 border-emerald-100 rounded-[2.5rem] bg-white shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center gap-3 mb-6">
        <span className="bg-emerald-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
          Desafio de Fixação
        </span>
      </div>

      <div className="text-xl mb-8 font-medium text-slate-800">
        <LatexRenderer content={exercicio.pergunta} />
      </div>

      <div className="grid gap-4 mb-8">
        {listaOpcoes.map((opcao) => {
          const isCorreta = respondido && opcao.key === exercicio.resposta_correta.toLowerCase();
          const isErrada = respondido && selecionada === opcao.key && opcao.key !== exercicio.resposta_correta.toLowerCase();
          const isSelecionada = selecionada === opcao.key;

          return (
            <button
              key={opcao.key}
              onClick={() => !respondido && setSelecionada(opcao.key)}
              disabled={respondido}
              className={`p-5 rounded-2xl border-2 text-left transition-all flex items-center gap-4 group ${
                isSelecionada && !respondido ? "border-emerald-500 bg-emerald-50 shadow-inner" : "border-slate-100"
              } ${isCorreta ? "border-green-500 bg-green-50 ring-2 ring-green-200" : ""} 
                ${isErrada ? "border-red-500 bg-red-50" : ""} 
                ${!respondido ? "hover:border-emerald-200 hover:bg-slate-50" : "cursor-default"}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold uppercase transition-colors ${
                isSelecionada || isCorreta ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"
              }`}>
                {opcao.key}
              </div>
              <div className="flex-1">
                <LatexRenderer content={opcao.value} />
              </div>
            </button>
          );
        })}
      </div>

      {!respondido ? (
        <button
          onClick={verificarResposta}
          disabled={!selecionada}
          className="w-full py-5 bg-[#0f3d2e] text-white rounded-2xl font-bold hover:bg-emerald-800 transition-all disabled:opacity-20 disabled:grayscale shadow-lg active:scale-[0.98]"
        >
          Confirmar Resposta
        </button>
      ) : (
        <div className="p-8 bg-emerald-50 rounded-[2rem] border border-emerald-100 animate-in fade-in zoom-in duration-300">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">
              {selecionada === exercicio.resposta_correta.toLowerCase() ? "🎯" : "💡"}
            </span>
            <p className="font-black text-emerald-900 text-lg">
              {selecionada === exercicio.resposta_correta.toLowerCase() ? "Excelente, Alberto!" : "Não desanime!"}
            </p>
          </div>
          <div className="text-emerald-800 leading-relaxed border-t border-emerald-200/50 pt-4">
            <p className="text-xs uppercase font-bold mb-2 opacity-60">Explicação Técnica:</p>
            <LatexRenderer content={exercicio.explicacao} />
          </div>
        </div>
      )}
    </div>
  );
}
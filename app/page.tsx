import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import CapturaPage from "./captura/page";

export default function Home() {
  return (
    <>
      {/* HEADER FIXO */}
      <Header />

      <main>
        {/* HERO */}
        <Hero />

        {/* COMO FUNCIONA */}
        <section
          id="como-funciona"
          className="py-24 px-6"
          style={{
            background: "linear-gradient(180deg, #e6f7ef 0%, #ffffff 80%)",
          }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f3d2e] mb-6">
              Como funciona o NotaOn
            </h2>

            <p className="text-[#355f52] max-w-2xl mx-auto mb-16">
              Um método simples, organizado e eficiente para quem quer aprender
              de verdade e evoluir com confiança.
            </p>

            <div className="grid md:grid-cols-3 gap-10">
              {/* CARD 1 */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="font-semibold text-lg text-[#0f3d2e] mb-2">
                  Conteúdo organizado
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Aulas estruturadas por nível, objetivo e ritmo de aprendizagem.
                </p>
              </div>

              {/* CARD 2 */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl mb-4">🧠</div>
                <h3 className="font-semibold text-lg text-[#0f3d2e] mb-2">
                  Aprendizado inteligente
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Explicações claras, exercícios guiados e reforço contínuo.
                </p>
              </div>

              {/* CARD 3 */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="font-semibold text-lg text-[#0f3d2e] mb-2">
                  Evolução real
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Você acompanha seu progresso e ganha segurança a cada etapa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CURSOS / MODALIDADES */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f3d2e] mb-6">
              Cursos e modalidades
            </h2>

            <p className="text-[#4b6f63] max-w-2xl mx-auto mb-16">
              O NotaOn acompanha você em diferentes momentos da sua jornada educacional.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* ENEM */}
              <div className="rounded-2xl border border-[#d9efe6] p-8 text-left hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-[#0f3d2e] mb-2">
                  ENEM
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Preparação completa com foco em interpretação, prática e estratégia.
                </p>
              </div>

              {/* VESTIBULARES */}
              <div className="rounded-2xl border border-[#d9efe6] p-8 text-left hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-[#0f3d2e] mb-2">
                  Vestibulares
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Conteúdo direcionado para as principais provas do país.
                </p>
              </div>

              {/* CONCURSOS */}
              <div className="rounded-2xl border border-[#d9efe6] p-8 text-left hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-[#0f3d2e] mb-2">
                  Concursos
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Organização, constância e foco nos temas que mais caem.
                </p>
              </div>

              {/* REFORÇO */}
              <div className="rounded-2xl border border-[#d9efe6] p-8 text-left hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-[#0f3d2e] mb-2">
                  Reforço escolar
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Apoio contínuo para fortalecer a base e recuperar confiança.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CapturaPage />

        {/* PARA QUEM É O NOTAON */}
        <section className="py-24 px-6 bg-[#f3fbf8]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0f3d2e] mb-4">
                Para quem é o NotaOn
              </h2>
              <p className="text-[#4b6f63] max-w-2xl mx-auto">
                Se você quer estudar com mais clareza, foco e confiança, o NotaOn é para você.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {/* PERFIL 1 */}
              <div className="bg-white rounded-2xl p-8 border border-[#d9efe6]">
                <h3 className="text-lg font-semibold text-[#0f3d2e] mb-3">
                  Quem vai prestar ENEM ou vestibular
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  E precisa de organização, prática constante e direção certa nos estudos.
                </p>
              </div>

              {/* PERFIL 2 */}
              <div className="bg-white rounded-2xl p-8 border border-[#d9efe6]">
                <h3 className="text-lg font-semibold text-[#0f3d2e] mb-3">
                  Quem estuda para concursos
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  E busca consistência, foco no que importa e melhor aproveitamento do tempo.
                </p>
              </div>

              {/* PERFIL 3 */}
              <div className="bg-white rounded-2xl p-8 border border-[#d9efe6]">
                <h3 className="text-lg font-semibold text-[#0f3d2e] mb-3">
                  Estudantes que precisam de reforço
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Para fortalecer a base, tirar dúvidas e acompanhar o ritmo da escola.
                </p>
              </div>

              {/* PERFIL 4 */}
              <div className="bg-white rounded-2xl p-8 border border-[#d9efe6]">
                <h3 className="text-lg font-semibold text-[#0f3d2e] mb-3">
                  Quem já tentou estudar sozinho
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Mas sente dificuldade em manter constância e motivação.
                </p>
              </div>

              {/* PERFIL 5 */}
              <div className="bg-white rounded-2xl p-8 border border-[#d9efe6]">
                <h3 className="text-lg font-semibold text-[#0f3d2e] mb-3">
                  Quem quer estudar sem pressão
                </h3>
                <p className="text-sm text-[#4b6f63]">
                  Com método, acompanhamento e evolução no próprio ritmo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA PRINCIPAL */}
        <section className="py-28 px-6 bg-linear-to-br from-[#0f3d2e] via-[#145c43] to-[#1f8f63] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Estudar pode ser mais leve e eficiente
            </h2>

            <p className="text-lg text-white/85 mb-10">
              O NotaOn ajuda você a organizar seus estudos, manter o foco  
              e evoluir com confiança — no seu ritmo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 rounded-full bg-white text-[#0f3d2e] font-semibold hover:bg-white/90 transition">
                Quero começar agora
              </button>

              <button className="px-8 py-4 rounded-full border border-white/40 text-white hover:bg-white/10 transition">
                Falar com um orientador
              </button>
            </div>

            <p className="mt-8 text-sm text-white/70">
              Sem compromisso • Atendimento humano • Método claro
            </p>
          </div>
        </section>
        
      </main>
    </>
  );
}

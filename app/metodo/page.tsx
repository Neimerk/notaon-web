export default function MetodoNotaOn() {
  return (
    <main className="bg-white text-[#0f3d2e]">

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#1f6f4a] to-[#4fd1a5] text-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl text-green-700 font-light mb-6">
            O Método NotaOn
          </h1>
          <p className="text-lg text-green-950 max-w-2xl">
            Estudar bem não é estudar mais. É estudar certo.
          </p>
        </div>
      </section>

      {/* CONCEITO */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-light mb-6">
          Nossa filosofia
        </h2>
        <p className="text-lg text-[#335e4c] max-w-3xl">
          O NotaOn nasceu da necessidade de organizar o estudo,
          reduzir ansiedade e aumentar rendimento com método claro.
        </p>
      </section>

      {/* PASSOS */}
      <section className="bg-[#f3faf6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-light mb-10">
            Como funciona
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Organização",
                text: "Conteúdo estruturado por temas e níveis",
              },
              {
                title: "Prática",
                text: "Exercícios direcionados e provas reais",
              },
              {
                title: "Evolução",
                text: "Acompanhamento e ajustes contínuos",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="border border-[#cfe6da] rounded-xl p-6"
              >
                <h3 className="text-xl mb-3">{step.title}</h3>
                <p className="text-[#335e4c]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FECHAMENTO */}
      <section className="py-20 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-light mb-6">
          Estudo com clareza gera resultado
        </h2>
        <p className="text-lg text-[#335e4c]">
          Nosso método foi criado para quem quer aprender de verdade,
          sem atalhos ilusórios.
        </p>
      </section>

    </main>
  );
}

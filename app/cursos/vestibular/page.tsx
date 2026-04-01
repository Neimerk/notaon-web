import ContactCTA from "@/components/ContactCTA";

export default function CursoVestibular() {
  return (
    <main className="bg-white text-[#0f3d2e]">

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#0f3d2e] to-[#1f6f4a] text-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-light mb-6">
            Curso Preparatório para Vestibulares
          </h1>
          <p className="text-lg text-white/85 max-w-2xl">
            Conteúdo direcionado para as principais universidades do país.
          </p>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-light mb-6">
          Para quem é este curso?
        </h2>
        <ul className="space-y-3 text-lg text-[#335e4c]">
          <li>✔ Estudantes focados em universidades públicas</li>
          <li>✔ Quem busca aprofundamento por banca</li>
          <li>✔ Quem quer estudar com estratégia</li>
        </ul>
      </section>

      <ContactCTA />

      {/* DIFERENCIAIS */}
      <section className="bg-[#f3faf6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-light mb-6">
            Como o NotaOn ajuda
          </h2>
          <p className="text-lg text-[#335e4c] max-w-3xl">
            Análise de provas anteriores, organização por temas recorrentes
            e foco nos padrões de cada vestibular.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0f3d2e] text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-light mb-6">
          Prepare-se com método
        </h2>
        <button className="px-10 py-4 rounded-full bg-[#4fd1a5] text-[#0f3d2e] font-semibold hover:opacity-90 transition">
          Quero começar
        </button>
      </section>

    </main>
  );
}

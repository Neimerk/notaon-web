import ContactCTA from "@/components/ContactCTA";

export default function CursoConcursos() {
  return (
    <main className="bg-white text-[#0f3d2e]">

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#0f3d2e] to-[#145c42] text-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-light mb-6">
            Curso Preparatório para Concursos
          </h1>
          <p className="text-lg text-white/85 max-w-2xl">
            Disciplina, foco e estratégia para aprovação.
          </p>
        </div>
      </section>

      {/* PERFIL */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-light mb-6">
          Para quem é o curso?
        </h2>
        <ul className="space-y-3 text-lg text-[#335e4c]">
          <li>✔ Iniciantes em concursos</li>
          <li>✔ Quem precisa de base sólida</li>
          <li>✔ Quem busca rotina e constância</li>
        </ul>
      </section>

      <ContactCTA />

      {/* MÉTODO */}
      <section className="bg-[#f3faf6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-light mb-6">
            Nosso método
          </h2>
          <p className="text-lg text-[#335e4c] max-w-3xl">
            Organização por disciplinas, revisão programada e foco nos temas
            mais cobrados pelas bancas.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0f3d2e] text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-light mb-6">
          Estude com estratégia
        </h2>
        <button className="px-10 py-4 rounded-full bg-[#4fd1a5] text-[#0f3d2e] font-semibold hover:opacity-90 transition">
          Quero me preparar
        </button>
      </section>

    </main>
  );
}

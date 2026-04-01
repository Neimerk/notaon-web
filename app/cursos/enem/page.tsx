import ContactCTA from "@/components/ContactCTA";

export default function CursoENEM() {
  return (
    <main className="bg-white text-[#0f3d2e]">

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#0f3d2e] to-[#1f6f4a] text-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-light mb-6">
            Curso Preparatório ENEM
          </h1>
          <p className="text-lg text-white/85 max-w-2xl">
            Estude com método, organização e foco no que realmente cai.
          </p>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-light mb-6">
          Para quem é o curso?
        </h2>
        <ul className="space-y-3 text-lg text-[#335e4c]">
          <li>✔ Estudantes do ensino médio</li>
          <li>✔ Quem vai prestar ENEM novamente</li>
          <li>✔ Quem precisa de base sólida e organização</li>
        </ul>
      </section>

      <ContactCTA />

      {/* CONTEÚDO */}
      <section className="bg-[#f3faf6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-light mb-6">
            O que você vai aprender
          </h2>
          <p className="text-lg text-[#335e4c] max-w-3xl">
            Linguagens, Matemática, Ciências Humanas, Ciências da Natureza
            e Redação, com foco em interpretação, estratégia e prática.
          </p>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-light mb-10">
          Diferenciais NotaOn
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Método organizado por temas",
            "Foco em provas anteriores",
            "Acompanhamento contínuo",
          ].map((item) => (
            <div
              key={item}
              className="border border-[#cfe6da] rounded-xl p-6"
            >
              <p className="text-lg">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0f3d2e] text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-light mb-6">
          Comece sua preparação hoje
        </h2>
        <button className="px-10 py-4 rounded-full bg-[#4fd1a5] text-[#0f3d2e] font-semibold hover:opacity-90 transition">
          Quero me inscrever
        </button>
      </section>

    </main>
  );
}
